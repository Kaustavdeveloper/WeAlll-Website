import React from "react";
import "./platforms-we-manage.css";
// Importing icons
import fb_icon from "../../../../../assets/images/fb_icon.png";
import insta_icon from "../../../../../assets/images/insta_icon.png";
import twitter_icon from "../../../../../assets/images/twitter_icon.png";
import youtube_icon from "../../../../../assets/images/youtube_icon.png";
import linkedin_icon from "../../../../../assets/images/linkedin_icon.png";
import pinterest_icon from "../../../../../assets/images/pinterest_icon.png";

const PlatformsWeManage = () => {
    return (
        <section className="platforms-manage-section">
            <div className="pm-bg-gradient"></div>
            <div className="pm-bg-particles"></div>

            <div className="container">
                <div className="pm-header fade-up">
                    <h2>Platforms We Manage</h2>
                    <p>
                        Commanding your presence across the digital universe.
                    </p>
                </div>

                {/* 3D Gyroscope System */}
                <div className="pm-gyroscope-container">

                    {/* Core */}
                    <div className="pm-core">
                        <div className="pm-core-text">We Alll<br />Social<br />Hub</div>
                    </div>

                    {/* Inner Ring (Fast Spin) */}
                    <div className="pm-ring ring-inner"></div>

                    {/* Middle Ring (Vertical-ish) */}
                    <div className="pm-ring ring-middle">
                        <div className="pm-satellite sat-5">
                            <img src={linkedin_icon} alt="LinkedIn" />
                            <div className="pm-sat-info">LinkedIn B2B</div>
                        </div>
                        <div className="pm-satellite sat-6">
                            <img src={twitter_icon} alt="Twitter" />
                            <div className="pm-sat-info">Twitter Trends</div>
                        </div>
                    </div>

                    {/* Outer Ring (Horizontal-ish) */}
                    <div className="pm-ring ring-outer">
                        <div className="pm-satellite sat-1">
                            <img src={fb_icon} alt="Facebook" />
                            <div className="pm-sat-info">Facebook Ads</div>
                        </div>
                        <div className="pm-satellite sat-2">
                            <img src={insta_icon} alt="Instagram" />
                            <div className="pm-sat-info">Insta Growth</div>
                        </div>
                        <div className="pm-satellite sat-3">
                            <img src={youtube_icon} alt="YouTube" />
                            <div className="pm-sat-info">YouTube SEO</div>
                        </div>
                        <div className="pm-satellite sat-4">
                            <img src={pinterest_icon} alt="Pinterest" />
                            <div className="pm-sat-info">Pinterest Pins</div>
                        </div>
                    </div>

                </div>

                {/* Mobile Fallback */}
                <div className="pm-mobile-grid">
                    <div className="pm-mobile-card">
                        <img src={fb_icon} alt="Facebook" />
                        <h4>Facebook</h4>
                    </div>
                    <div className="pm-mobile-card">
                        <img src={insta_icon} alt="Instagram" />
                        <h4>Instagram</h4>
                    </div>
                    <div className="pm-mobile-card">
                        <img src={linkedin_icon} alt="LinkedIn" />
                        <h4>LinkedIn</h4>
                    </div>
                    <div className="pm-mobile-card">
                        <img src={youtube_icon} alt="YouTube" />
                        <h4>YouTube</h4>
                    </div>
                    <div className="pm-mobile-card">
                        <img src={twitter_icon} alt="Twitter" />
                        <h4>Twitter</h4>
                    </div>
                    <div className="pm-mobile-card">
                        <img src={pinterest_icon} alt="Pinterest" />
                        <h4>Pinterest</h4>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default PlatformsWeManage;
