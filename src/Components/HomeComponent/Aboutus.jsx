import React from 'react'
import aboutImage from "../../assets/images/home-ai-img.webp";
import creativebgImage from "../../assets/images/creativebg.png";
import agencypattern from "../../assets/images/agency-pattern.png";

import ca1 from "../../assets/images/ca-1.png";
import ca2 from "../../assets/images/ca-2.png";
import ca3 from "../../assets/images/ca-3.png";
import ca4 from "../../assets/images/ca-4.png";

const Aboutus = () => {

    const bgStyle = {
        backgroundImage: `url(${creativebgImage})`,
    };


    return (
        <>
            <section className="section connecting-section position-relative">
                <div className="container">
                    <div className="row align-items-center justify-content-center">

                        <div className="col-xl-6 col-lg-12 col-md-12 col-12 text-xl-start text-lg-start text-md-start text-start order-xl-1 order-lg-2 order-md-2 order-2">
                            <div className="connecting-content">
                                <h2 className="section-title">
                                    <span className="creative-bg" style={bgStyle}>AI-First</span> Creative Agency
                                </h2>

                                <p>
                                    At Pixel Street, we combine an AI-first approach to break
                                    free from bottlenecks with human ingenuity to deliver
                                    faster, smarter, and more impactful communications.
                                    Creativity is hardwired into our DNA and we use technology
                                    to enhance it—crafting communications that cut through the
                                    noise.
                                </p>

                                <p>
                                    Every campaign is built to capture shrinking attention
                                    spans, focusing on the stuff that truly matters: attention,
                                    engagement, conversions, and growth. No BS, no delays—just
                                    impactful ideas executed with precision.
                                </p>

                                <p>
                                    In a fast-moving world, staying relevant means more than
                                    standing out—it’s about connecting. We turn insights into
                                    stories that inspire action. Every second counts, and we’re
                                    here to make sure it does!
                                </p>
                            </div>
                        </div>

                        <div className="col-xl-6 col-lg-12 col-md-12 order-xl-2 order-lg-1 order-md-1 order-1">
                            <div className='about_img'>
                                <div className="team-img-full">
                                    <img src={aboutImage} alt="" />
                                </div>
                                <div className="creative-icon">
                                    <img src={ca1} alt="" />
                                    <img src={ca2} alt="" />
                                    <img src={ca3} alt="" />
                                    <img src={ca4} alt="" />
                                </div>
                            </div>


                        </div>

                        <div className="bg-patter-crea">
                            <img src={agencypattern} alt="Creative Agency pattern" />
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}

export default Aboutus