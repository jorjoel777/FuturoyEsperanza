
import React from 'react';

const CityscapeSmall: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        viewBox="0 0 200 30" 
        fill="currentColor"
        preserveAspectRatio="none"
        {...props}
    >
        <path d="M0 30 V20 H10 V15 H20 V20 H35 V10 H45 V20 H60 V5 H70 V20 H85 V12 H95 V20 H110 V18 H120 V20 H140 V8 H150 V20 H165 V14 H175 V20 H190 V10 H200 V30 Z" />
    </svg>
);

export default CityscapeSmall;