import React from 'react'
import { Link } from 'react-router-dom'

function Gallery() {
  return (
    <div>
     <main>
  {/*? Hero Start */}
  <div className="slider-area2">
    <div className="slider-height2 d-flex align-items-center">
      <div className="container">
        <div className="row">
          <div className="col-xl-12">
            <div className="hero-cap hero-cap2 pt-70">
              <h2>Gallery</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Hero End */}
  {/*? Gallery Area Start */}
  <div className="gallery-area">
    <div className="container-fluid ">
      <div className="row">
        <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
          <div className="box snake mb-30">
            <div className="gallery-img big-img" style={{backgroundImage: 'url(assets/img/gallery/gallery1.png)'}} />
            <div className="overlay">
              <div className="overlay-content">
                <h3>Muscle gaining </h3>
                <a href="gallery"><i className="ti-plus" /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
          <div className="box snake mb-30">
            <div className="gallery-img big-img" style={{backgroundImage: 'url(assets/img/gallery/gallery2.png)'}} />
            <div className="overlay">
              <div className="overlay-content">
                <h3>Muscle gaining </h3>
                <Link to="gallery"><i className="ti-plus" /></Link>
           </div>
            </div>
          </div>
        </div>
        <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
          <div className="box snake mb-30">
            <div className="gallery-img big-img" style={{backgroundImage: 'url(assets/img/gallery/gallery3.png)'}} />
            <div className="overlay">
              <div className="overlay-content">
                <h3>Muscle gaining </h3>
                <Link to="gallery"><i className="ti-plus" /></Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6">
          <div className="box snake mb-30">
            <div className="gallery-img big-img" style={{backgroundImage: 'url(assets/img/gallery/gallery4.png)'}} />
            <div className="overlay">
              <div className="overlay-content">
                <h3>Muscle gaining </h3>
                <Link to="gallery"><i className="ti-plus" /></Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6">
          <div className="box snake mb-30">
            <div className="gallery-img big-img" style={{backgroundImage: 'url(assets/img/gallery/gallery5.png)'}} />
            <div className="overlay">
              <div className="overlay-content">
                <h3>Muscle gaining </h3>
                <Link to="gallery"><i className="ti-plus" /></Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
          <div className="box snake mb-30">
            <div className="gallery-img big-img" style={{backgroundImage: 'url(assets/img/gallery/gallery6.png)'}} />
            <div className="overlay">
              <div className="overlay-content">
                <h3>Muscle gaining </h3>
                <Link to="gallery"><i className="ti-plus" /></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Gallery Area End */}
  {/* ? services-area */}
   <section className="services-area">
          <div className="container">
            <div className="row justify-content-between">
              <div className="col-xl-4 col-lg-4 col-md-6 col-sm-8">
                <div className="single-services mb-40">
                  <div className="features-icon">
                    <img src="assets/img/icon/icon1.svg" alt />
                  </div>
                  <div className="features-caption">
                    <h3>Location</h3>
                    <p>
                      📍 We work from Ahmedabad, Gujarat — India
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 col-sm-8">
                <div className="single-services mb-40">
                  <div className="features-icon">
                    <img src="assets/img/icon/icon2.svg" alt />
                  </div>
                  <div className="features-caption">
                    <h3>Phone</h3>
                    <p>📞 +91 98645 55878</p>
                    <p> 📞 +91 99234 55678</p>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 col-sm-8">
                <div className="single-services mb-40">
                  <div className="features-icon">
                    <img src="assets/img/icon/icon3.svg" alt />
                  </div>
                  <div className="features-caption">
                    <h3>Email</h3>
                    <p>jacson346@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
</main>

    </div>
  )
}

export default Gallery
