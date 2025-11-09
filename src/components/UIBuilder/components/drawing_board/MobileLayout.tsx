import React from 'react';
import MobileHeader from './MobileHeader';
import MobileScreen from '../drawing_board/MobileScreen';
import MobileFooter from './MobileFooter';

interface MobileLayoutProps {
  title: string;
  children: React.ReactNode;
  screenClassName?: string;
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ title, children, screenClassName }) => {
  return (
    <div className="mobile-layout">
      <MobileHeader title={title} />
      <MobileScreen className={screenClassName}>
        {children}
      </MobileScreen>
    </div>
  );
};

export default MobileLayout;
