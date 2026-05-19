import '../assets/style/About.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';

function About () {
    return (

<>

{/* {aboutsection} */}

<section className='about-sec py-5'>
  <div className='container'>
    <div className='row justify-content-center mb-5'>
        
    <div className='col-lg-9 text-center' data-aos="fade-up">
       <h2 className='about-title'>Who We Are</h2>
       <p className="about-desc">
            Welcome to Heritage Binder, where the timeless art of book conservation meets modern craftsmanship. 
            We are dedicated to preserving history, restoring cherished family heirlooms, and crafting bespoke legal 
            and archival volumes with absolute precision. Our studio combines traditional hand-binding techniques with 
            premium grade materials to guarantee longevity and aesthetic excellence. From heavy-duty industrial ledger 
            restoration to exquisite gold-leaf embossing, we honor the legacy of the written word. We cater to collectors, 
            scholars, and institutions who demand nothing short of perfection for their archival documents. Every spine we 
            bind and every leaf we gild tells a story of passion, endurance, and immaculate design.
        </p>
    </div>

    </div>
  </div>
</section>

{/* {papersection} */}

<section className='pap-sec py-5'>
  <div className='container'>
     <div className='row g-4'>
       
    <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
        <div className="spec-card">
        <h4 className="spec-card-title mb-4">Available Papers</h4>
        <ul className="list-unstyled spec-list">
        <li><i className="bi bi-file-earmark-text"></i>Economy White Paper (75gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Premium White Paper (75gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Bond Paper (85gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Duo White Paper (90gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Glossy White Paper (100gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Glossy White Paper (130gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Glossy White Paper (170gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Matte Paper (250gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Glossy Paper (250gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Matte Paper (300gsm)</li>
        <li><i className="bi bi-file-earmark-text"></i>Glossy Paper (300gsm)</li>
        </ul>
    </div>
    </div>

    <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
        <div className="spec-card">
            <h4 className="spec-card-title mb-4">Document Sizes</h4>
         <ul className="list-unstyled spec-list">
        <li className="mb-3">
        <strong className="doc-list d-block">A3 Layout</strong>
        <span className="text-muted a-par-t small">297 × 420 millimeters or 11.69 × 16.54 inches</span>
        </li>
        <li className="mb-3">
        <strong className="doc-list d-block">A4 Layout</strong>
        <span className="text-muted a-par-t small">210 × 297 millimeters or 8.27 × 11.69 inches</span>
        </li>
        <li className="mb-3">
        <strong className="doc-list d-block">A5 Layout</strong>
        <span className="text-muted a-par-t small">148 × 210 millimeters or 5.83 × 8.27 inches</span>
        </li>
        <li className="mb-3">
        <strong className="doc-list d-block">B5 Layout</strong>
        <span className="text-muted a-par-t small">175 × 250 millimeters or 6.9 × 8.27 inches</span>
        </li>
        </ul>
    </div>
    </div>

        <div className="col-lg-4 col-md-12" data-aos="fade-up" data-aos-delay="300">
        <div className="spec-card">
            <h4 className="spec-card-title mb-4">Binding Options</h4>
         <ul className="list-unstyled spec-list binding-badge-container">
            <li className="binding-badge">Corner Stapled</li>
            <li className="binding-badge">Spiral Binding</li>
            <li className="binding-badge">Twin Loop Wire or Wiro Binding</li>
            <li className="binding-badge">Stapled Binding</li>
            <li className="binding-badge">Saddle Stitch</li>
            <li className="binding-badge">Hard Binding</li>
            <li className="binding-badge">Hard Binding with Golden Print</li>
            <li className="binding-badge">Soft Cover Binding / Perfect Binding</li>
            <li className="binding-badge">Glue Binding / Tape Binding</li>
         </ul>
    </div>
    </div>



     </div>
  </div>
</section>
        

</>


    )
}

export default About;