
import React from 'react';

type IconProps = {
  className?: string;
};

export const TrainIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8.13a4 4 0 0 1 0 7.75"></path>
    <path d="M3 15h18"></path>
    <path d="M12 15v-2"></path>
    <path d="M8 15v-2"></path>
    <path d="M16 15v-2"></path>
    <path d="M4 15l-1.5-1.5"></path>
    <path d="M20 15l1.5-1.5"></path>
    <path d="M3 9h18v6h-18z"></path>
    <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"></path>
  </svg>
);

export const BusIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 17.5h.01"></path>
    <path d="M18 17.5h.01"></path>
    <path d="M4 17.5V14a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3.5"></path>
    <path d="M2 12V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4"></path>
    <path d="M12 12V6.5"></path>
  </svg>
);

export const SubwayIcon: React.FC<IconProps> = ({ className }) => (
   <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path>
    <path d="M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path>
    <path d="M12 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"></path>
    <path d="m14 4-2 2-2-2"></path>
    <path d="m14 14-2 2-2-2"></path>
    <path d="m14 20-2 2-2-2"></path>
   </svg>
);

export const MapPinIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

export const LocationIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s-8-4.5-8-11.5a8 8 0 1 1 16 0c0 7-8 11.5-8 11.5z"></path>
        <circle cx="12" cy="10.5" r="3.5"></circle>
    </svg>
);
