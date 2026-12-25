package com.quickfix.backend.controller;

import com.quickfix.backend.entity.Service;
import com.quickfix.backend.repository.ServiceRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "${app.cors.allowed-origin:http://localhost:5173}")
public class ServiceController {

    @Autowired
    private ServiceRepository serviceRepository;

    // Get all services
    @GetMapping
    public List<Service> getAllServices() {

        return serviceRepository.findAll();
    }

    // Get service by ID
    @GetMapping("/{id}")
    public ResponseEntity<Service> getServiceById(@PathVariable Long id) {
        return serviceRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Add new service
    @PostMapping
    public Service addService(@RequestBody Service service) {

        return serviceRepository.save(service);
    }

    // Update service
    @PutMapping("/{id}")
    public Service updateService(
            @PathVariable Long id,
            @RequestBody Service updatedService) {

        Service existingService = serviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Service not found"));

        existingService.setName(updatedService.getName());
        existingService.setDescription(updatedService.getDescription());
        existingService.setPrice(updatedService.getPrice());
        existingService.setImageUrl(updatedService.getImageUrl());

        return serviceRepository.save(existingService);
    }

    // Delete service
    @DeleteMapping("/{id}")
    public String deleteService(@PathVariable Long id) {

        if (!serviceRepository.existsById(id)) {
            throw new RuntimeException("Service not found");
        }

        serviceRepository.deleteById(id);

        return "Service deleted successfully";
    }
}