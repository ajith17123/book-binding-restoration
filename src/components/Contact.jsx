import '../assets/style/Contact.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';

function Contact () {
    return (

<>

{/* {contactsection} */}

<section className="contact-sec py-5">
            <div className="container">
                
                <div className="text-center mb-5" data-aos="fade-down">
                    <h2 className="section-title">Connect With Us</h2>
                    <p className="contact-subtitle text-muted">Let’s discuss your book restoration or custom binding projects</p>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-6 col-md-8 col-12" data-aos="zoom-in" data-aos-delay="100">
                        <div className="contact-card">
                            
                            <form className="contact-form">
                                
                                <div className="mb-4">
                                    <label className="form-label contact-label">Your Name</label>
                                    <input 
                                        type="text" 
                                        className="form-control contact-input" 
                                        placeholder="Enter your Name" 
                                        required 
                                    />
                                </div>

                        <div className="mb-4">
                                    <label className="form-label contact-label">Email Address</label>
                                    <input 
                                        type="email" 
                                        className="form-control contact-input" 
                                        placeholder="Enter your email address" 
                                        required 
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label contact-label">Message / Project Details</label>
                                    <textarea 
                                        className="form-control contact-input" 
                                        rows="5" 
                                        placeholder="Tell us about your book" 
                                        required
                                    ></textarea>
                                </div>

                                <div className="text-center mt-4">
                                    <button type="submit" className="contact-btn">
                                        Send Message
                                    </button>
                                </div>

                            </form>

                        </div>
                    </div>
                </div>

            </div>
        </section>

{/* {mapsection} */}

<section className='map-sec py-5'>
    <div className='container'>
        <div className='row justify-content-center'>
            <div className='col-12'>
                <div className='map-wrapper'>
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5711611762194!2d80.2541243!3d13.0624021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526615b15b5555%3A0x7d6f7c9e01a91d!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1716123456789!5m2!1sen!2sin" 
                        width="100%" 
                        height="400" 
                        allowFullScreen="" 
                        loading="lazy" 
                        title="Heritage Binder Map Location"
                        className="google-map"
                    ></iframe>
                </div>
            </div>
        </div>
    </div>
</section>



</>


    )
}

export default Contact;