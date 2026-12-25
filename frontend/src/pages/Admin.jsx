import { useEffect, useState } from "react";

import {
  getServices,
  addService,
  deleteService,
  getBookings
} from "../services/api";

function Admin() {

  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: ""
  });

  const loadData = async () => {

    try {
      const serviceResponse = await getServices();
      const bookingResponse = await getBookings();

      setServices(serviceResponse.data);
      setBookings(bookingResponse.data);

    } catch {
      console.error("Unable to load admin data.");
    }

  };

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const serviceResponse = await getServices();
        const bookingResponse = await getBookings();
        setServices(serviceResponse.data);
        setBookings(bookingResponse.data);
      } catch {
        console.error("Unable to load admin data.");
      }
    };

    loadInitialData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleAddService = async (e) => {

    e.preventDefault();

    try {

      await addService({
        ...form,
        price: Number(form.price)
      });

      alert("Service added successfully!");

      setForm({
        name: "",
        description: "",
        price: "",
        imageUrl: ""
      });

      loadData();

    } catch {
      alert("Unable to add service.");
    }

  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this service?")) return;

    try {

      await deleteService(id);

      alert("Service deleted successfully!");

      loadData();

    } catch {
      alert("Unable to delete service.");
    }

  };

  return (
    <section className="page-container">

      <div className="page-heading">
        <span>ADMIN PANEL</span>
        <h1>Dashboard</h1>
        <p>Manage services and customer bookings.</p>
      </div>

      <div className="admin-stats">

        <div className="stat-card">
          <h2>{services.length}</h2>
          <p>Total Services</p>
        </div>

        <div className="stat-card">
          <h2>{bookings.length}</h2>
          <p>Total Bookings</p>
        </div>

      </div>

      <div className="admin-form">

        <h2>Add New Service</h2>

        <form onSubmit={handleAddService}>

          <input
            type="text"
            name="name"
            placeholder="Service Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Service Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            min="1"
            required
          />

          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL (optional)"
            value={form.imageUrl}
            onChange={handleChange}
          />

          <button type="submit" className="primary-button">
            Add Service
          </button>

        </form>

      </div>

      <h2 className="admin-title">Manage Services</h2>

      <div className="admin-service-list">

        {services.map((service) => (

          <div className="admin-service" key={service.id}>

            <div>
              <h3>{service.name}</h3>
              <p>₹{service.price}</p>
            </div>

            <button
              className="danger-button"
              onClick={() => handleDelete(service.id)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

      <h2 className="admin-title">Recent Bookings</h2>

      <div className="booking-list">

        {bookings.map((booking) => (

          <div className="booking-card" key={booking.id}>

            <div>
              <h3>{booking.customerName}</h3>
              <p>{booking.phone}</p>
              <p>{booking.bookingDate}</p>
              <p>{booking.status}</p>
            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Admin;