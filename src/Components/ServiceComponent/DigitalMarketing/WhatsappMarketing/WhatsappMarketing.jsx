import React from "react";
import Intro from "../DigitalMarketing/InnerComponents/Intro";
import BannerComponent from "../../CommonComponents/BannerComponent";
import BottomComponents from "../../CommonComponents/BottomComponents";
import WhatsappProcess from "./InnerComponents/WhatsappProcess";
import WhatsappBenefits from "./InnerComponents/WhatsappBenefits";
import WhatsappStrategy from "./InnerComponents/WhatsappStrategy";

const WhatsappMarketing = () => {
  return (
    <>
      <Intro
        title="WhatsApp Marketing Services"
        desc="Harness the power of WhatsApp marketing to connect with your audience on a personal level. Our services help you create engaging campaigns, automate messages, and drive conversions through this popular messaging platform."
        defaultService="Digital Marketing"
        defaultBudget="50k - 1L"
      />
      <BannerComponent />
      <WhatsappProcess />
      <WhatsappBenefits />
      <WhatsappStrategy />
      <BottomComponents />
    </>
  );
};

export default WhatsappMarketing;
