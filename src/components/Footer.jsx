import '../assets/style/Footer.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';

function Footer () {
    return (

<>

<footer className="footer-sec py-5">
            <div className="container">
                <div className="row g-4">
                    
                    <div className="col-lg-4 col-md-6">
                        <div className="footer-brand mb-3">
                            <Link to="/" className="f-logo">
                                <i className="bi bi-book me-2"></i>Heritage Binder
                            </Link>
                        </div>
                        <p className="f-desc text-muted">
                            Preserving history, one page at a time. We specialize in antique book 
                            restoration, custom hand-binding, and conservation of archival heirlooms.
                        </p>
                        <div className="f-socials d-flex gap-3 mt-4 justify-content-center">
                            <a href="#" className="social-icon"><i className="bi bi-instagram"></i></a>
                            <a href="#" className="social-icon"><i className="bi bi-facebook"></i></a>
                            <a href="#" className="social-icon"><i className="bi bi-pinterest"></i></a>
                            <a href="#" className="social-icon"><i className="bi bi-envelope-fill"></i></a>
                        </div>
                    </div>

                    <div className="col-lg-2 col-md-6 col-6">
                        <h5 className="f-title mb-4">Explore</h5>
                        <ul className="list-unstyled f-links">
                            <li><Link className='foot-text' to="/">Home</Link></li>
                            <li><Link className='foot-text' to="/product">Services</Link></li>
                            <li><Link className='foot-text' to="/about">About Our Craft</Link></li>
                            <li><Link className='foot-text' to="/contact">Consultation</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-3 col-md-6 col-6">
                        <h5 className="f-title mb-4">Our Craft</h5>
                        <ul className="list-unstyled f-links">
                            <li><Link className='foot-text' to="/product">Leather Binding</Link></li>
                            <li><Link className='foot-text' to="/product">Bible Restoration</Link></li>
                            <li><Link className='foot-text' to="/product">Gold Leaf Gilding</Link></li>
                            <li><Link className='foot-text' to="/product">Archival Repair</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-3 col-md-6 justify-content-center">
                        <h5 className="f-title mb-4">Contact Info</h5>
                        <ul className="list-unstyled f-contact text-muted justify-content-center">
                            <li className="gap-2 mb-3 ">
                                <i className="bi bi-geo-alt-fill text-gold"></i>
                                <span>Vintage Street, Chennai - 600012</span>
                            </li>
                            <li className="gap-2 mb-3">
                                <i className="bi bi-telephone-fill text-gold"></i>
                                <span>+91 99582 58968</span>
                            </li>
                            <li className="gap-2">
                                <i className="bi bi-clock-fill text-gold"></i>
                                <span>Mon - Sat: 09:00 AM - 06:00 PM</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <hr className="f-hr my-4" />

                <div className="row align-items-center">
                    <div className="col-md-6 text-center text-md-start">
                        <p className="mb-0 text-muted copyright-text">
                            &copy; {new Date().getFullYear()} <span className="text-gold">Heritage Binder</span>. All Rights Reserved.
                        </p>
                    </div>
                    <div className="col-md-6 text-center text-md-end mt-3">
                        <small className="text-muted text-uppercase tracking-wider">Handcrafted with care</small>
                    </div>
                </div>

            </div>
        </footer>

</>


    )
}

export default Footer;