import React from 'react';
import Intro from '../DigitalMarketing/InnerComponents/Intro';
import BottomComponents from '../../CommonComponents/BottomComponents';
import './InnerComponents/marketing360-dark.css';
import Marketing360Problem from './InnerComponents/Marketing360Problem';
import Marketing360Solution from './InnerComponents/Marketing360Solution';
import Marketing360Stack from './InnerComponents/Marketing360Stack';
import Marketing360Flow from './InnerComponents/Marketing360Flow';
import Marketing360Framework from './InnerComponents/Marketing360Framework';
import Marketing360CaseStudy from './InnerComponents/Marketing360CaseStudy';
import Marketing360WhoNeeds from './InnerComponents/Marketing360WhoNeeds';
import Marketing360VsTraditional from './InnerComponents/Marketing360VsTraditional';
import Marketing360Packages from './InnerComponents/Marketing360Packages';
import Marketing360Addons from './InnerComponents/Marketing360Addons';


const VideoMarketing = () => {
  return (
    <>
      <Intro
        title="360° Marketing Services"
        desc="A unified ecosystem where Traffic, Engagement, Conversion, and Retention operate in absolute synergy to scale your brand."
        defaultService="Digital Marketing"
        defaultBudget="25k - 75k"
      />

      {/* 360 Marketing Ultra-Premium Dark Theme Wrapper */}
      <div className="mk360-dark-bg">
        <Marketing360Problem />
        <Marketing360Solution />
        <Marketing360Stack />
        <Marketing360Flow />
        <Marketing360Framework />
        <Marketing360CaseStudy />
        <Marketing360WhoNeeds />
        <Marketing360VsTraditional />
        <Marketing360Packages />
        <Marketing360Addons />
      </div>

      <BottomComponents />
    </>
  );
};

export default VideoMarketing;
