import React from "react";
import Intro from "../DigitalMarketing/InnerComponents/Intro";
import EmailHeroSection from "./InnerComponents/EmailHeroSection";
import EmailWhatWeOffer from "./InnerComponents/EmailWhatWeOffer";
import EmailHowItWorks from "./InnerComponents/EmailHowItWorks";
import EmailFeatures from "./InnerComponents/EmailFeatures";
import EmailBenefits from "./InnerComponents/EmailBenefits";
import EmailPackages from "./InnerComponents/EmailPackages";
import EmailAddons from "./InnerComponents/EmailAddons";
import BottomComponents from "../../CommonComponents/BottomComponents";
import "./InnerComponents/email-dark.css";

const EmailMarketing = () => {
  return (
    <>
      <Intro
        title="Email Marketing"
        desc="We're not just another Email marketing company. We are your ticket to getting noticed - by the right people, at the right time."
        defaultService="Digital Marketing"
        defaultBudget="50k - 1L"
      />
      <div className="email-dark-bg">
        <EmailHeroSection />
        <EmailWhatWeOffer />
        <EmailHowItWorks />
        <EmailFeatures />
        <EmailBenefits />
        <EmailPackages />
        <EmailAddons />
      </div>
      <BottomComponents />
    </>
  );
};

export default EmailMarketing;
