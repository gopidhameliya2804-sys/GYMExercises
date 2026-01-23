import React from 'react'

function About() {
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
              <h2>About Me</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Hero End */}
  {/*? Team */}
  <section className="team-area pt-80">
    <div className="container">
      <div className="row">
        <div className="col-lg-4 col-md-6">
          <div className="single-cat text-center mb-30 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".2s">
            <div className="cat-icon">
              <img src="assets/img/gallery/team1.png" alt />
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="single-cat text-center mb-30 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".4s">
            <div className="cat-icon">
              <img src="assets/img/gallery/team2.png" alt />
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="single-cat text-center mb-30 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".6s">
            <div className="cat-icon">
              <img src="assets/img/gallery/team3.png" alt />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Services End */}

  {/*? Blog Area Start */}
  <section className="home-blog-area pt-10 pb-50">
    <div className="container">
      {/* Section Tittle */}
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9 col-sm-10">
          <div className="section-tittle text-center wow fadeInUp" data-wow-duration="2s" data-wow-delay=".2s">
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-xl-6 col-lg-6 col-md-6">
          <div className="home-blog-single mb-30 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".2s">
            <div className="blog-img-cap">
              <div className="blog-img">
                <img src="assets/img/gallery/blog1.png" alt />
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-6 col-lg-6 col-md-6">
          <div className="home-blog-single mb-30 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".4s">
            <div className="blog-img-cap">
              <div className="blog-img">
                <img src="assets/img/gallery/blog2.png" alt />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Blog Area End */}
  
  {/* ? services-area */}
  <section className="services-area">
    <div className="container">
      <div className="row justify-content-between">
        <div className="col-xl-4 col-lg-4 col-md-6 col-sm-8">
          <div className="single-services mb-40 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".1s">
            <div className="features-icon">
              <img src="assets/img/icon/icon1.svg" alt />
            </div>
            <div className="features-caption">
              <h3>Location</h3>
              <p>📍 We work from Ahmedabad, Gujarat — India</p>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-8">
          <div className="single-services mb-40 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".2s">
            <div className="features-icon">
              <img src="assets/img/icon/icon2.svg" alt />
            </div>
            <div className="features-caption">
              <h3>Phone</h3>
              <p>📞 +91 98645 55878</p>
              <p>📞 +91 99234 55678</p>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-8">
          <div className="single-services mb-40 wow fadeInUp" data-wow-duration="2s" data-wow-delay=".4s">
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

export default About
