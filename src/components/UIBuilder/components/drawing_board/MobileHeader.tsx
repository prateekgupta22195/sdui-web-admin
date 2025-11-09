import React from 'react';

interface MobileHeaderProps {
  title: string;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ title }) => {
  return (
    <div className="mobile-header">
      <span className="layout-title">{title}</span>
    </div>
  );
};

export default MobileHeader;
