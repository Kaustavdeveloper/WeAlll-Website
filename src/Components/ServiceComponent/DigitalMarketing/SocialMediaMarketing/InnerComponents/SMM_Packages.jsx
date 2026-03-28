import React from 'react';
import './smm-packages.css';
// removed react-icons import

const packages = [
    {
        name: "Starter Plan",
        subtitle: "Best for small businesses",
        features: [
            "12 posts per month",
            "4 reels ideas per month",
            "Captions + hashtags included",
            "Basic profile optimization",
            "Monthly report"
        ],
        btnText: "Get Starter Plan",
        isPopular: false
    },
    {
        name: "Standard Growth Plan",
        subtitle: "Best for consistent growth",
        features: [
            "20 posts per month",
            "8 reels ideas per month",
            "Stories content support",
            "Hashtag strategy + content calendar",
            "Engagement support (basic)",
            "Monthly analytics report"
        ],
        btnText: "Get Standard Plan",
        isPopular: true
    },
    {
        name: "Premium Marketing Plan",
        subtitle: "Best for brand building + leads",
        features: [
            "30 posts per month",
            "12 reels ideas per month",
            "Full content calendar planning",
            "Advanced engagement strategy",
            "Paid Ads Management (FB/Insta)",
            "Lead generation campaigns",
            "Monthly report + optimization"
        ],
        btnText: "Get Premium Plan",
        isPopular: false
    }
];

const addons = [
    "Facebook/Instagram Ads Setup",
    "Full Monthly Reels Script Writing",
    "Influencer Collaboration Support",
    "Landing Page Design for Ads",
    "WhatsApp Marketing Integration",
    "Content Shoot Guidance / Creative Direction"
];

const SMM_Packages = () => {
    return (
        <section className="smm-packages-section">
            <div className="sp-bg-grid"></div>
            <div className="container">
                <div className="sp-header fade-up">
                    <h2>Social Media Marketing Packages</h2>
                    <p>Choose a monthly plan based on your business goals. Custom packages are also available for startups, brands, and agencies.</p>
                </div>

                <div className="sp-cards-container">
                    {packages.map((pkg, index) => (
                        <div className={`sp-card ${pkg.isPopular ? 'popular' : ''}`} key={index}>
                            <h3>{pkg.name}</h3>
                            <div className="sp-desc">{pkg.subtitle}</div>
                            <ul className="sp-features">
                                {pkg.features.map((feature, i) => (
                                    <li key={i}>{feature}</li>
                                ))}
                            </ul>
                            <div className="sp-delivery">Delivery: Monthly Management</div>
                            <button className="sp-btn">{pkg.btnText}</button>
                        </div>
                    ))}
                </div>

                <div className="sp-addons">
                    <h3>Optional Add-ons</h3>
                    <div className="sp-addon-grid">
                        {addons.map((addon, index) => (
                            <div className="sp-addon-item" key={index}>
                                <span className="sp-addon-icon">+</span>
                                <span className="sp-addon-text">{addon}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SMM_Packages;
