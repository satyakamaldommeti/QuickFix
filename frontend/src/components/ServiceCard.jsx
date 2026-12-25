import { Link } from "react-router-dom";

function ServiceCard({ service }) {
    return (
        <div className="service-card">

            <img
                src={
                    service.imageUrl ||
                    "https://placehold.co/600x400?text=Service"
                }
                alt={service.name}
            />

            <div className="service-card-content">

                <h3>{service.name}</h3>

                <p>{service.description}</p>

                <div className="service-card-bottom">

                    <h3>₹{service.price}</h3>

                    <Link to={`/book/${service.id}`} className="small-button">
                        Book Now
                    </Link>

                </div>

            </div>
        </div>
    );
}

export default ServiceCard;