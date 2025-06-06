import type { FC } from 'react';

interface LogoProps {
  className?: string;
}

const Logo: FC<LogoProps> = ({ className = '' }) => {
  return (
    <div className={`font-logo text-3xl ${className}`}>
      <span className="font-extralight">nex</span>
      <span className="font-normal">OS</span>
    </div>
  );
};

export default Logo;
