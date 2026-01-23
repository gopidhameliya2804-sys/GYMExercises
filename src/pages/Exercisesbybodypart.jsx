import React, { useEffect, useState } from 'react'
import { Card, Col, ListGroup, Row } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

function Exercisesbybodypart() {
    let [bodyaprtList , setBodypartlist] = useState([]);
    let [exercises, setExercises] = useState([]);
    let bodypart = useLocation().pathname.split("/")[2];

    async function fetchbodypart() {
        const url = 'https://exercisedb.p.rapidapi.com/exercises/bodyPartList';
        const options = {
	        method: 'GET',
	        headers: {
            'x-rapidapi-key': '986832f5demshe1f9813e699e4c7p14aa76jsn3c8602ce2e39',
            'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
	        }
        };

        try {
	        const response = await fetch(url, options);
	        const result = await response.json();
            setBodypartlist(result);
	        console.log(result);
        } catch (error) {
	        console.error(error);
        }
    }

    useEffect(() => {
        fetchbodypart()
    }, []);

    async function Exerciseslist() {
        const url = `https://exercisedb.p.rapidapi.com/exercises/bodyPart/${bodypart}`;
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
          setExercises(result);
        } catch (error) {
          console.error(error);
        }
    }
    
    useEffect(() => {
       Exerciseslist();
    }, [bodypart]);

    useEffect(() => {
       Exerciseslist();
    }, []);

    console.log(exercises);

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
                    <h2>BodyPart </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Hero End */}
        {/*? Blog Area Start*/}
        <section className="blog_area section-padding">
          <div className="container">
            <div className="row">
              <div className="col-lg-3">
                <div className="blog_right_sidebar">
                  <aside className="single_sidebar_widget post_category_widget">
                    <h4 className="widget_title" style={{ color: "#2d2d2d" }}>
                      BoaryPart List
                    </h4>
                    {bodyaprtList ? (<>
                      {bodyaprtList.map((value, index) => {
                        return(
                            <>
                               <ul className="list cat-list">
                                    <li>
                                        <Link to={`/exercisesbybodypart/${value}`} key={index}  className="d-flex">
                                        <p>{value}</p></Link>
                                    </li>
                                </ul>
                            </>
                        )
                    })}
                    </>) : (<> 
                      <p>Loading...</p>
                    </>)}
                  </aside>
                </div>
              </div>
              <div className="col-lg-9 mb-5 mb-lg-0">
                <div className="blog_left_sidebar">
                  <article className="blog_item">
                    <div className="blog_details">
                        <Row>
                        {exercises ? (<>
                          {exercises.map((exercise , index) => {
                            return (
                              <>
                                <Col sm="6" md="4" className="mt-2">
                                  <Card>
                                    <Card.Img
                                      variant="top"
                                      src="https://static.vecteezy.com/system/resources/previews/004/568/588/original/gym-exercise-semi-flat-color-character-set-posing-figures-full-body-people-on-white-fitness-isolated-modern-cartoon-style-illustration-for-graphic-design-and-animation-collection-vector.jpg"
                                    />
                                    <Card.Body>
                                      <Card.Title>
                                        <b>{exercise.name}</b>
                                      </Card.Title>
                                      <Card.Text>
                                        {exercise.description}
                                      </Card.Text>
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
                          <p>Loading...</p>
                        </>)}
                        </Row>
                    </div>
                  </article>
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

export default Exercisesbybodypart
