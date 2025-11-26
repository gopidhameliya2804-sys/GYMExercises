import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <div>
            {/* ? Preloader Start */}
            <div id="preloader-active">
                <div className="preloader d-flex align-items-center justify-content-center">
                    <div className="preloader-inner position-relative">
                        <div className="preloader-circle" />
                        <div className="preloader-img pere-text">
                            <img src="assets/img/logo/loder.png" alt="" />
                        </div>
                    </div>
                </div>
            </div>
            {/* Preloader End */}
            <header>
                {/* Header Start */}
                <div className="header-area header-transparent">
                    <div className="main-header header-sticky">
                        <div className="container-fluid">
                            <div className="menu-wrapper d-flex align-items-center justify-content-between">
                                {/* Logo */}
                                <div className="logo">
                                    <Link to="/">
                                        <img src="assets/img/logo/logo.png" alt="" />
                                    </Link>
                                </div>
                                {/* Main-menu */}
                                <div className="main-menu f-right d-none d-lg-block">
                                    <nav>
                                        <ul id="navigation">
                                            <li><Link to="">Home</Link></li>
                                            <li><Link to="about">About</Link></li>
                                            <li><Link to="exerciseslist">Exercises</Link>
                                                <ul class="submenu">
                                                    <li><Link to="bodypartlist">BodyPart</Link></li>
                                                    <li><Link to="equipmentlist">Equipment</Link></li>
                                                    <li><Link to="targetlist">Target</Link></li>
                                                </ul>
                                            </li>
                                            <li><Link to="gallery">Gallery</Link></li>
                                            <li><Link to="contact">Contact</Link></li>
                                        </ul>
                                    </nav>
                                </div>
                                {/* Header-btn */}
                                <div className="header-btns d-none d-lg-block f-right">
                                    <Link to="contact" className="btn">Contact me</Link>
                                </div>
                                {/* Mobile Menu */}
                                <div className="col-12">
                                    <div className="mobile_menu d-block d-lg-none"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Header End */}
            </header>
        </div>
    )
}

export default Header
