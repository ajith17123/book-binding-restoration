import '../assets/style/Home.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';
import ab1 from '../assets/image/a1.jpg';


function Home () {
    return (

<>

{/* {herosection} */}

<section className="hero-sec">
    <div className="container">
    <div className="row justify-content-center text-center">
    <div className="col-lg-10" data-aos="zoom-out">
        <span className="hero-sub-tag">The Art of Book Conservation</span>
        <h1 className="hero-title">Preserving History,<br />Crafting Legacy</h1>
        <p className="hero-desc">
            Where traditional hand-binding techniques meet modern archival precision. 
            We restore cherished heirlooms, legal volumes, and craft bespoke leather journals built to endure generations.
        </p>
    <div className="hero-btns">
        <Link to="/product" className="btn-hero">
        Explore Catalog
        </Link>
        <Link to="/contact" className="btn-hero1">
        Book Restoration
        </Link>
    </div>
    </div>
    </div>
       </div>
                
</section>

{/* {imagesection} */}

<section className='img-sec py-5'>
  <div className='container'>
      <div className='row g-4'>
         
    <div className='prod-img'>
        <img src={ab1} alt="book" className='img-fluid image-h' />
    </div>

      </div>
  </div>
</section>

{/* {aboutsection} */}

<section className='about-sec py-5'>
  <div className='container'>
    <h2 className='sec-title'>Who We Are</h2>
    <div className='row'>
       
      <div className='col-12 text-center'>
         <div className='about-text'>
             <p className='ab-para'>
    At The Heritage Binders, we believe your most cherished books should endure for generations. 
    Every faded historical volume, worn family Bible, and damaged rare manuscript that enters our 
    studio undergoes a meticulous preservation assessment by expert hands. Using traditional 
    hand-sewing techniques passed down through generations combined with state-of-the-art archival-grade, 
    acid-free materials, we restore life to deteriorating spines and craft bespoke leather bindings 
    tailored to honor the written word.
            </p>
         </div>
      </div>

   <button className='ab-btn'><Link className='btn-about' to="/about">Read More</Link></button>

    </div>
  </div>
</section>

{/* {statsection} */}

<section className='stat-sec py-5'>
  <div className='container'>
    <div className='row g-4 justify-content-center' data-aos="fade-up" >
        
        <div className='col-md-3 col-6'>
          <div className='stat-box-item'>
            <h2 className='stat-number'>12,000+</h2>
            <p className='stat-label'>Pages Preserved</p>
          </div>
        </div>

        <div className='col-md-3 col-6'>
          <div className='stat-box-item'>
            <h2 className='stat-number'>450+</h2>
            <p className='stat-label'>Bibles Restored</p>
          </div>
        </div>

        <div className='col-md-3 col-6'>
          <div className='stat-box-item'>
            <h2 className='stat-number'>25+</h2>
            <p className='stat-label'>Years of Craft</p>
          </div>
        </div>

        <div className='col-md-3 col-6'>
          <div className='stat-box-item'>
            <h2 className='stat-number'>100%</h2>
            <p className='stat-label'>Archival Quality</p>
          </div>
        </div>

    </div>
  </div>
</section>





</>


    )
}

export default Home;