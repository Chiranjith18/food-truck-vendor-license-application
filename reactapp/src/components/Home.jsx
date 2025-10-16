import { Link } from "react-router-dom";
import './Home.css';

function Home() {
    return (
        <div className="home-container">
            <h2 className="home-title">Welcome to the Food Truck Vendor Application</h2>
            <div className="home-card">
                <p className="home-message">
                    <b>Discover the Best Food Trucks in Chennai & Bangalore!</b><br /><br />
                    Join our community of talented vendors and connect with food lovers who love culinary delights on wheels.<br /><br />
                    Whether you’re a vendor looking to showcase your food or a foodie wanting to explore vibrant street food, you’ve come to the right place!
                </p>
                <Link to="/apply" className="home-btn">Become a Vendor</Link>
            </div>
        </div>
    );
}

export default Home;
