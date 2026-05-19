import '../assets/style/Product.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import img1 from '../assets/image/p1.jpg';
import img2 from '../assets/image/p2.jpg';
import img3 from '../assets/image/p3.jpg';
import img4 from '../assets/image/p4.jpg';
import img5 from '../assets/image/p5.jpg';
import img6 from '../assets/image/p6.jpg';
import img7 from '../assets/image/p7.jpg';
import img8 from '../assets/image/p8.jpg';
import img9 from '../assets/image/p9.jpg';

function Product () {

const productData = [
        {
            id: 1,
            name: "Premium Leather Journal",
            desc: "Handcrafted full-grain leather bound book with vintage deckled edge sheets.",
            price: "₹1,499",
            badge: "Best Seller",
            img: img1
        },
        {
            id: 2,
            name: "Antique Bible Restoration",
            desc: "Genuine leather rib spine treatment with premium golden foil corner accents.",
            price: "₹3,499",
            badge: "Restoration",
            img: img2
        },
        {
            id: 3,
            name: "Hardbound Golden Notebook",
            desc: "Hardcover custom binding embellished with personalized gold typographic print.",
            price: "₹899",
            badge: "Bespoke",
            img: img3
        },
        {
            id: 4,
            name: "Archival Document Ledger",
            desc: "Heavy-duty legal and institutional grade binding tailored for historical files.",
            price: "₹2,199",
            badge: "Archival",
            img: img4
        },
        {
            id: 5,
            name: "Classic Velvet Guestbook",
            desc: "Plush velvet cover layout with gold leaf hot stamping architecture panels.",
            price: "₹1,250",
            badge: "Luxury",
            img: img5
        },
        {
            id: 6,
            name: "Minimalist Spiral Binder",
            desc: "Premium twin loop wire binding with flexible matte-finish structural sheets.",
            price: "₹450",
            badge: "Economy",
            img: img6
        },
        {
            id: 7,
            name: "Saddle-Stitched Brochure",
            desc: "Elegant custom catalog layout compiled securely via high-end saddle wiring.",
            price: "₹350",
            badge: "Corporate",
            img: img7
        },
        {
            id: 8,
            name: "Perfect Bound Softcover",
            desc: "Clean glue-binding design blueprint perfect for custom novels and lookbooks.",
            price: "₹699",
            badge: "Premium",
            img: img8
        },
        {
            id: 9,
            name: "Vintage Monogram Sketchbook",
            desc: "Heavy-gsm textured artist sheets bound neatly with embossed personal crest.",
            price: "₹1,799",
            badge: "Collector's",
            img: img9
        }
    ];

    return (

<>

<section className="product-sec py-5">
            <div className="container">
                
                <div className="text-center mb-5" data-aos="fade-down">
                    <h2 className="section-title">Our Featured Products</h2>
                    <p className="product-subtitle">Explore our curated collection of artisanal bindings and custom journals</p>
                </div>

                <div className="row g-4">
                    {productData.map((product) => (
                        <div 
                            className="col-lg-4 col-md-6 col-12" 
                            key={product.id} 
                            data-aos="fade-up">

                            <div className="product-card h-100">
                                <div className="product-img-wrapper">
                                    <div className="product-badge">{product.badge}</div>
                                    <div className="product-placeholder-img">
                                        <img src={product.img} alt={product.name} className='img-prod' />
                                    </div>
                                </div>
                                <div className="product-details">
                                    <h5 className="product-name">{product.name}</h5>
                                    <p className="product-desc-short text-muted">{product.desc}</p>
                                    <div className="d-flex justify-content-between align-items-center mt-4">
                                        <span className="product-price">{product.price}</span>
                                        <button className="product-action-btn">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>

</>


    )
}

export default Product;