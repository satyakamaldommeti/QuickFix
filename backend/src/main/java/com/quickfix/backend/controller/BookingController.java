package com.quickfix.backend.controller;

import com.quickfix.backend.entity.Booking;
import com.quickfix.backend.entity.Service;
import com.quickfix.backend.repository.BookingRepository;
import com.quickfix.backend.repository.ServiceRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "${app.cors.allowed-origin:http://localhost:5173}")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    // Get all bookings
    @GetMapping
    public List<Booking> getAllBookings() {

        return bookingRepository.findAll();
    }

    // Create booking
    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        if (booking.getService() == null || booking.getService().getId() == null) {
            throw new RuntimeException("Service ID is required");
        }

        Long serviceId = booking.getService().getId();

        Service service = serviceRepository.findById(serviceId)
                .orElseThrow(() ->
                        new RuntimeException("Service not found"));

        booking.setService(service);
        booking.setStatus("PENDING");

        return bookingRepository.save(booking);
    }

    // Cancel booking
    @DeleteMapping("/{id}")
    public String cancelBooking(@PathVariable Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        booking.setStatus("CANCELLED");
        bookingRepository.save(booking);

        return "Booking cancelled successfully";
    }

    // Update booking status
    @PutMapping("/{id}/status")
    public Booking updateBookingStatus(
            @PathVariable Long id,
            @RequestBody Booking updatedBooking) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        booking.setStatus(updatedBooking.getStatus());

        return bookingRepository.save(booking);
    }
}