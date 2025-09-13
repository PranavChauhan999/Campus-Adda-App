import React from 'react';

const BundlePlaceholderIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M.75 3.75h16.5a1.5 1.5 0 011.5 1.5v16.5a1.5 1.5 0 01-1.5 1.5H3.75a1.5 1.5 0 01-1.5-1.5V5.25a1.5 1.5 0 011.5-1.5h16.5M3.75 3.75v16.5M3.75 3.75H2.25m1.5 0H3.75m0 0v1.5m0-1.5h-1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.25h15M9 12.75h6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 21.75h9.75a1.5 1.5 0 001.5-1.5V5.25a1.5 1.5 0 00-1.5-1.5H6.75a1.5 1.5 0 00-1.5 1.5v15a1.5 1.5 0 001.5 1.5z" transform="rotate(-10 12 12)" />
    </svg>
);

export default BundlePlaceholderIcon;