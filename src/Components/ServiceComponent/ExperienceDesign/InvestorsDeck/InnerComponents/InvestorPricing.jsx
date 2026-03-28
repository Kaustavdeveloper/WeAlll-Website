import React from "react";
import "./investor-pricing.css";

const pricingPackages = [
  {
    title: "Starter Investor Deck",
    subtitle: "Best for early-stage founders",
    price: "Custom",
    delivery: "3-5 days",
    btnText: "Get Starter Deck",
    features: [
      "8–12 slides",
      "Basic structure refinement",
      "Professional slide design",
      "2 revisions included",
    ],
  },
  {
    title: "Growth Fundraising Deck",
    subtitle: "Best for active fundraising",
    price: "Custom",
    delivery: "5-7 days",
    btnText: "Get Growth Deck",
    isPopular: true,
    features: [
      "12–18 slides",
      "Full storytelling development",
      "Data & financial slide formatting",
      "Custom icons & visual hierarchy",
      "3–4 revisions included",
    ],
  },
  {
    title: "Premium Capital-Raise",
    subtitle: "Best for serious investor presentations",
    price: "Custom",
    delivery: "7-12 days",
    btnText: "Get Premium Deck",
    features: [
      "20+ slides",
      "Strategic narrative consultation",
      "Advanced data visualization",
      "Financial projection formatting",
      "Competitive landscape design",
      "Speaker notes included",
      "Unlimited revisions (within scope)",
    ],
  },
];

const addons = [
  {
    title: "Elevator Pitch Script Writing",
    desc: "Short powerful pitch 30-90s",
    icon: "🎙️",
  },
  {
    title: "Executive Summary Writing",
    desc: "1-2 page compelling overview",
    icon: "📝",
  },
  {
    title: "Financial Model Formatting",
    desc: "Clean spreadsheet design",
    icon: "📊",
  },
  {
    title: "Investor Q&A Preparation Slides",
    desc: "Anticipate tough questions",
    icon: "🤝",
  },
  {
    title: "Pitch Coaching Consultation",
    desc: "Live delivery feedback",
    icon: "🗣️",
  },
  {
    title: "Editable Canva / Google Slides Version",
    desc: "Easy to edit layouts",
    icon: "🎨",
  },
];

const InvestorPricing = () => {
  return (
    <section className="inv-pricing-section">
      <div className="container">
        <div className="text-center mb-5">
          <span className="inv-subtitle">PACKAGES & SUPPORT</span>
          <h2 className="inv-title">
            Flexible Packages Based on <br />
            <span className="inv-highlight">Your Funding Stage</span>
          </h2>
          <div className="inv-animated-underline mx-auto"></div>
          <p className="inv-desc mx-auto" style={{ maxWidth: "700px" }}>
            We offer scalable investor deck solutions for startups and growing
            businesses. Let us help you close your next round.
          </p>
        </div>

        <div className="row g-4 inv-pricing-grid">
          {pricingPackages.map((pkg, idx) => (
            <div className="col-lg-4 col-md-6" key={idx}>
              <div
                className={`inv-pricing-card ${pkg.isPopular ? "popular" : ""}`}
              >
                {pkg.isPopular && (
                  <div className="inv-popular-badge">Most Popular</div>
                )}

                <div className="inv-card-header">
                  <h3>{pkg.title}</h3>
                  <h4>{pkg.subtitle}</h4>
                  <div className="inv-price">{pkg.price}</div>
                  <div className="inv-delivery">Delivery: {pkg.delivery}</div>
                </div>

                <div className="inv-card-body">
                  <ul className="inv-features-list">
                    {pkg.features.map((feature, fIdx) => (
                      <li key={fIdx}>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="inv-card-footer">
                  <button className="btn w-100 inv-pricing-btn">
                    {pkg.btnText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upgraded Optional Add-ons Layout */}
        <div className="inv-addons-area mt-5 pt-5">
          <div className="text-center mb-4">
            <h3 className="text-white">
              Optional <span className="inv-highlight">Add-ons</span>
            </h3>
          </div>

          <div className="inv-addons-grid-modern">
            {addons.map((addon, index) => (
              <div className="inv-addon-card-premium" key={index}>
                <div className="inv-addon-icon-box">{addon.icon}</div>
                <div className="inv-addon-content">
                  <h4>{addon.title}</h4>
                  <p>{addon.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestorPricing;
