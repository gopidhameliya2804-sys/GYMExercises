import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Exercisedetails() {
  let [exercise, setExercise] = useState({});
  let [instructions, setInstructions] = useState([]);
  let [image, setImage] = useState("");

  const { id } = useParams();
  console.log(id);

  async function fetchexercidetails() {
    const url = `https://exercisedb.p.rapidapi.com/exercises/exercise/${id}`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "986832f5demshe1f9813e699e4c7p14aa76jsn3c8602ce2e39",
        "x-rapidapi-host": "exercisedb.p.rapidapi.com",
      },
    };
    try {
      const response = await fetch(url, options);
      const result = await response.json();
      console.log(result);
      setExercise(result);
      setInstructions(result.instructions);
    } catch (error) {
      console.error(error);
    }
  }

  async function fetchImage() {
    const url = `https://exercisedb.p.rapidapi.com/image?resolution=360&exerciseId=${id}`;
    const options = {
	    method: 'GET',
	    headers: {
        'x-rapidapi-key': '986832f5demshe1f9813e699e4c7p14aa76jsn3c8602ce2e39',
        'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
	    }
    };

    try {
	    const response = await fetch(url, options);
	    const blob = await response.blob();
      const imgUrl = URL.createObjectURL(blob);
      setImage(imgUrl)
  	  console.log(imgUrl);
    } catch (error) {
	    console.error(error);
    }
  }

  useEffect(() => {
    if (id) {
      fetchexercidetails();
      fetchImage();
    }
  }, [id]);

  console.log(exercise);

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
                    <h2>Exercise Details</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
        {/*? Blog Area Start */}
        <section className="blog_area single-post-area section-padding ">
          <div className="container">
            <div className="row">
              <div className="col-12 posts-list">
                <div className="single-post">
                  <div className="feature-img text-center border border-1 border-black">
                    <img
                      className="img-fluid"
                      src={image}
                      alt
                    />
                  </div>
                  <div className="blog-author">
                    <h2 style={{ color: "#2d2d2d" }}>{exercise.name}</h2>
                    <ul className="blog-info-link mt-4 mb-4">
                      <li>
                        <b>BodyPart :</b> {exercise.bodyPart}
                      </li>
                      <li>
                        <b>Equipment : </b>
                        {exercise.equipment}
                      </li>
                    </ul>
                    <ul className="blog-info-link mt-3 mb-4">
                      <li>
                        <b>Target :</b> {exercise.target}
                      </li>
                      <li>
                        <b>Category :</b> {exercise.category}
                      </li>
                    </ul>
                    <p className="excert">
                      <b>Description : </b>
                      {exercise.description}
                    </p>
                    <p className="mt-3">
                      <b>Instructions :</b>
                      {instructions ? (<>
                        {instructions.map((value) => {
                        return (
                          <>
                            <p><b>-</b> {value}</p>
                          </>
                        );
                      })}
                      </>) : (<>
                        <p>Loading...</p>
                      </>)}
                    </p>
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
  );
}

export default Exercisedetails;
