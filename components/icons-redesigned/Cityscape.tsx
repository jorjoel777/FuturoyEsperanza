
import React from 'react';

const Cityscape: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="currentColor" {...props}>
    <path d="M1440,84.2V120H0V84.2c28.3-24,53.3-43.2,75.1-57.8C128.5,1,180.1,0,225,0s89,5.8,135,17.4
      c35.2,8.9,69.5,23.3,105,33.3c37.5,10.6,75,15.6,150,15.6s112.5-5,150-15.6c35.5-10,69.8-24.4,105-33.3
      C994,5.8,1035,0,1080,0s96.5,1,150,26.4C1251.7,41,1276.7,60.2,1305,84.2H1440z"/>
  </svg>
);

export default Cityscape;
