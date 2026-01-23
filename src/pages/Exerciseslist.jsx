import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, ListGroup, Row, Col } from "react-bootstrap";

function Exerciseslist() {
  let [exercises, setExercises] = useState([]);
  let [query, setQuery] = useState("");

  let navigate = useNavigate();

  async function Exerciseslist() {
    const url = "https://exercisedb.p.rapidapi.com/exercises";
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "c0dd7b4176mshfe753f9968b6414p159fddjsnd6459cd369e3",
        "x-rapidapi-host": "exercisedb.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      setExercises(result);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    Exerciseslist();
  }, []);
  console.log(exercises);

  function handleSubmit(e) {
    e.preventDefault();
    navigate(`/search?query=${query}`);
  }

  console.log(query);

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
                    <h2>Exercises</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
        {/*? Team */}
        <section className="team-area fix section-padding30">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="section-tittle text-center mb-55">
                  <h3 className="text-black">All Exercises</h3>
                </div>
              </div>
            </div>
            <div className="blog_right_sidebar w-25 ms-auto">
              <aside className="single_sidebar_widget search_widget">
                <form onSubmit={handleSubmit} >
                  <div className="form-group">
                    <div className="input-group mb-3">
                      <input
                        onChange={(e) => {
                          setQuery(e.target.value);
                        }}
                        type="text"
                        className="form-control"
                        placeholder="Search Exercise"
                        onfocus="this.placeholder = ''"
                        onblur="this.placeholder = 'Search Keyword'"
                      />
                      <div className="input-group-append">
                        <button
                          className="btns"
                          type="button"
                          style={{ backgroundColor: "#760102" }}
                        >
                          <i className="ti-search" />
                        </button>
                      </div>
                    </div>
                  </div>
                  {/*<button className="button rounded-0 primary-bg text-primary w-100 btn_1 boxed-btn"
                    type="submit" >
                    Search
                  </button>*/}
                </form>
              </aside>
            </div>
            <Row>
              {exercises ? (<>
                {exercises.map((exercise) => {
                return (
                  <>
                    <Col sm="6" md="4" className="mt-5">
                      <Card>
                        <Card.Img
                          variant="top"
                          src="https://static.vecteezy.com/system/resources/previews/004/568/588/original/gym-exercise-semi-flat-color-character-set-posing-figures-full-body-people-on-white-fitness-isolated-modern-cartoon-style-illustration-for-graphic-design-and-animation-collection-vector.jpg"
                        />
                        <Card.Body>
                          <Card.Title>
                            <b>{exercise.name}</b>
                          </Card.Title>
                          <Card.Text>{exercise.description}</Card.Text>
                        </Card.Body>
                        <ListGroup className="list-group-flush">
                          <ListGroup.Item>
                            <b>Equipment :</b> {exercise.equipment}{" "}
                          </ListGroup.Item>
                          <ListGroup.Item>
                            <b>BodyPart :</b> {exercise.bodyPart}
                          </ListGroup.Item>
                          <ListGroup.Item>
                            <b>Target :</b> {exercise.target}
                          </ListGroup.Item>
                        </ListGroup>
                        <Card.Body>
                          <Link to={`/exercise/${exercise.id}`}>
                            View Details
                          </Link>
                        </Card.Body>
                      </Card>
                    </Col>
                  </>
                );
              })}
              </>) : (<>
                <p>Loading ....</p>
              </>)}
            </Row>  
          </div>
        </section>
        {/* Services End */}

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
                    <p>📞 +91 99234 55678</p>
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

export default Exerciseslist;
