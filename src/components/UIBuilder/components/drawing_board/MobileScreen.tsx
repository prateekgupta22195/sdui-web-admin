import React from 'react';

interface MobileScreenProps {
  children: React.ReactNode;
  className?: string;
}

const MobileScreen: React.FC<MobileScreenProps> = ({ children, className = '' }) => {
  return (
    <div className={`mobile-screen ${className}`}>
      <div className="screen-content">
        {children}
      </div>
    </div>
  );
};

export default MobileScreen;
