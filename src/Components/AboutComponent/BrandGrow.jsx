import React from 'react'
import BrandImage from "../../assets/images/services-image-01.webp";
const BrandGrow = () => {
    return (
        <>
            <section className="sde-conect nabout-conect">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="sdeconect-desc top-title">
                                <span>Let’s help your </span>
                                <h2>Brand <b>Grow</b></h2>
                                <p>
                                    You could be a start-up pining for brand recognition or a big player looking for a soaring
                                    online presence – know that you are at the right place at the right time. Our approach is a
                                    reflection of top advertising culture agency in India. Let’s connect; tell us about your needs -
                                    content development, design, or digital marketing, and we’ll be delighted to showcase our
                                    experience to you.
                                </p>
                                <a href="#" className="btn btn-primary btn_cust">Connect Now <span className='arrow_circle'><i className="fa-solid fa-arrow-right"></i></span></a>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="sdeconect-img">
                                <img src={BrandImage} alt="CTA" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default BrandGrow