import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div>
            <main>
                {/* slider Area Start */}
                <div className="slider-area position-relative">
                    <div className="slider-active">
                        {/* Single Slider */}
                        <div className="single-slider slider-height d-flex align-items-center">
                            <div className="container">
                                <div className="row">
                                    <div className="col-xl-9 col-lg-9 col-md-10">
                                        <div className="hero__caption">
                                            <span data-animation="fadeInLeft" data-delay="0.1s">Hi This is  Zacson</span>
                                            <h1 data-animation="fadeInLeft" data-delay="0.4s">Gym Trainer</h1>
                                            <Link to="exerciseslist" className="border-btn hero-btn" data-animation="fadeInLeft" data-delay="0.8s">View Exercises</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* slider Area End */}
                {/* Traning categories Start */}
                <section className="traning-categories black-bg">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-xl-6 col-lg-6">
                                <div className="single-topic text-center mb-30">
                                    <div className="topic-img">
                                        <img src="assets/img/gallery/cat1.png" alt="" />
                                        <div className="topic-content-box">
                                            <div className="topic-content">
                                                <h3>Personal traning</h3>
                                                <p>You’ll look at graphs and charts in Task One, how to approach the task and <br /> the language needed for a successful answer.</p>
                                                <a href="courses.html" className="border-btn">View Courses</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6">
                                <div className="single-topic text-center mb-30">
                                    <div className="topic-img">
                                        <img src="assets/img/gallery/cat2.png" alt="" />
                                        <div className="topic-content-box">
                                            <div className="topic-content">
                                                <h3>Group traning</h3>
                                                <p>You’ll look at graphs and charts in Task One, how to approach the task and <br /> the language needed for a successful answer.</p>
                                                <a href="courses.html" className="btn">View Courses</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Traning categories End */}
                {/* Team */}
                <section className="team-area fix">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-12">
                                <div className="section-tittle text-center mb-55 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".1s">
                                    <h2>What I Offer</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4 col-md-6">
                                <div className="single-cat text-center mb-30 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".2s" >
                                    <div className="cat-icon">
                                        <img src="assets/img/gallery/team1.png" alt="" />
                                    </div>
                                    <div className="cat-cap">
                                        <h5><a href="services.html">Body Building</a></h5>
                                        <p>You’ll look at graphs and charts in Task One, how to approach the task </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="single-cat text-center mb-30 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".4s">
                                    <div className="cat-icon">
                                        <img src="assets/img/gallery/team2.png" alt="" />
                                    </div>
                                    <div className="cat-cap">
                                        <h5><a href="services.html">Muscle Gain</a></h5>
                                        <p>You’ll look at graphs and charts in Task One, how to approach the task </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="single-cat text-center mb-30 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".6s">
                                    <div className="cat-icon">
                                        <img src="assets/img/gallery/team3.png" alt="" />
                                    </div>
                                    <div className="cat-cap">
                                        <h5><a href="services.html">Weight Loss</a></h5>
                                        <p>You’ll look at graphs and charts in Task One, how to approach the task </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Services End */}
                {/* Gallery Area Start */}
                <div className="gallery-area section-padding30 ">
                    <div className="container-fluid ">
                        <div className="row">
                            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
                                <div className="box snake mb-30">
                                    <div className="gallery-img big-img" style={{ backgroundImage: "url('assets/img/gallery/gallery1.png')" }}></div>
                                    <div className="overlay">
                                        <div className="overlay-content">
                                            <h3>Muscle gaining </h3>
                                            <a href="gallery.html"><i className="ti-plus" /></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
                                <div className="box snake mb-30">
                                    <div className="gallery-img big-img" style={{ backgroundImage: "url('assets/img/gallery/gallery2.png')" }}></div>
                                    <div className="overlay">
                                        <div className="overlay-content">
                                            <h3>Muscle gaining </h3>
                                            <a href="gallery.html"><i className="ti-plus" /></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
                                <div className="box snake mb-30">
                                    <div className="gallery-img big-img" style={{ backgroundImage: "url('assets/img/gallery/gallery3.png')" }}></div>
                                    <div className="overlay">
                                        <div className="overlay-content">
                                            <h3>Muscle gaining </h3>
                                            <a href="gallery.html"><i className="ti-plus" /></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6">
                                <div className="box snake mb-30">
                                    <div className="gallery-img big-img" style={{ backgroundImage: "url('assets/img/gallery/gallery4.png')" }}></div>
                                    <div className="overlay">
                                        <div className="overlay-content">
                                            <h3>Muscle gaining </h3>
                                            <a href="gallery.html"><i className="ti-plus" /></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6">
                                <div className="box snake mb-30">
                                    <div className="gallery-img big-img" style={{ backgroundImage: "url('assets/img/gallery/gallery5.png')" }}></div>
                                    <div className="overlay">
                                        <div className="overlay-content">
                                            <h3>Muscle gaining </h3>
                                            <a href="gallery.html"><i className="ti-plus" /></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6">
                                <div className="box snake mb-30">
                                    <div className="gallery-img big-img" style={{ backgroundImage: "url('assets/img/gallery/gallery6.png')" }}></div>
                                    <div className="overlay">
                                        <div className="overlay-content">
                                            <h3>Muscle gaining </h3>
                                            <a href="gallery.html"><i className="ti-plus" /></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Gallery Area End */}
                
                {/* services-area */}
                <section className="services-area">
                    <div className="container">
                        <div className="row justify-content-between">
                            <div className="col-xl-4 col-lg-4 col-md-6 col-sm-8">
                                <div className="single-services mb-40 wow fadeInUp" data-wow-duration="1s" data-wow-delay=".1s">
                                    <div className="features-icon">
                                        <img src="assets/img/icon/icon1.svg" alt="" />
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
                                        <img src="assets/img/icon/icon2.svg" alt="" />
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
                                        <img src="assets/img/icon/icon3.svg" alt="" />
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

export default Home
