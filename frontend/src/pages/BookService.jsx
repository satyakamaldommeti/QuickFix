
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createBooking, getServiceById } from "../services/api";

function BookService() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
    bookingDate: ""
  });

  useEffect(() => {
    getServiceById(id)
      .then((response) => {
        setService(response.data);
      })
      .catch((error) => {
        console.error("Error fetching service:", error);
        alert("Unable to load service.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    try {
      const bookingData = {
        ...formData,
        service: {
          id: Number(id)
        }
      };

      await createBooking(bookingData);

      alert("Booking created successfully!");
      navigate("/bookings");
    } catch (error) {
      console.error("Booking error:", error);
      alert("Booking failed. Please try again.");
    }
  };

  if (loading) return <h2>Loading service...</h2>;
  if (!service) return <h2>Service not found.</h2>;

  return (
    <div className="booking-page">
      <div className="booking-container">
        <h1>Book Your Service</h1>

        <div className="selected-service">
          <h3>{service.name}</h3>
          <p>{service.description}</p>
          <h3>₹{service.price}</h3>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <label>Full Name</label>
          <input
            type="text"
            name="customerName"
            placeholder="Enter your name"
            value={formData.customerName}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter 10-digit phone number"
            value={formData.phone}
            onChange={handleChange}
            maxLength="10"
            required
          />

          <label>Address</label>
          <textarea
            name="address"
            placeholder="Enter your complete address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <label>Booking Date</label>
          <input
            type="date"
            name="bookingDate"
            min={new Date().toLocaleDateString("en-CA")}
            value={formData.bookingDate}
            onChange={handleChange}
            required
          />

          <button type="submit" className="booking-submit">
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookService;
