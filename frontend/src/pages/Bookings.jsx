import { useEffect, useState } from "react";
import {
  getBookings,
  cancelBooking
} from "../services/api";

function Bookings() {

  const [bookings, setBookings] = useState([]);

  const loadBookings = () => {
    getBookings()
      .then((response) => {
        setBookings(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id) => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      await cancelBooking(id);
      alert("Booking cancelled successfully!");
      loadBookings();
    } catch {
      alert("Unable to cancel booking.");
    }
  };

  return (
    <section className="page-container">

      <div className="page-heading">
        <span>BOOKING HISTORY</span>
        <h1>My Bookings</h1>
        <p>Manage your service appointments.</p>
      </div>

      {bookings.length === 0 ? (

        <p className="empty-message">
          No bookings available.
        </p>

      ) : (

        <div className="booking-list">

          {bookings.map((booking) => (

            <div className="booking-card" key={booking.id}>

              <div>
                <h3>{booking.customerName}</h3>

                <p>Phone: {booking.phone}</p>

                <p>Address: {booking.address}</p>

                <p>Date: {booking.bookingDate}</p>

                <p>Status: {booking.status}</p>

              </div>

              {booking.status !== "CANCELLED" && (
                <button
                  className="danger-button"
                  onClick={() => handleCancel(booking.id)}
                >
                  Cancel Booking
                </button>
              )}

            </div>

          ))}

        </div>

      )}

    </section>
  );
}

export default Bookings;