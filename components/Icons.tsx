
import React from 'react';

type IconProps = {
  className?: string;
};

export const UploadCloudIcon: React.FC<IconProps> = ({ className = "h-12 w-12 text-slate-500" }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-1" />
    <path d="M9 15l3 -3l3 3" />
    <path d="M12 12l0 9" />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ className = "h-5 w-5" }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
    <path d="M7 11l5 5l5 -5" />
    <path d="M12 4l0 12" />
  </svg>
);

export const LogoIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-indigo-500" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 4h16v4h-16zM4 10h16v4h-16zM4 16h16v4h-16z"></path>
    </svg>
);

export const AlertTriangleIcon: React.FC<IconProps> = ({ className = "h-12 w-12" }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M12 9v4" />
    <path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z" />
    <path d="M12 16h.01" />
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ className = "h-7 w-7 text-yellow-400" }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2" />
        <path d="M8 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2" />
        <path d="M12 10a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2" />
        <path d="M12 2v4" />
        <path d="M12 18v4" />
        <path d="M22 12h-4" />
        <path d="M6 12h-4" />
        <path d="M4.2 4.2l2.8 2.8" />
        <path d="M17 17l2.8 2.8" />
        <path d="M4.2 19.8l2.8 -2.8" />
        <path d="M19.8 4.2l-2.8 2.8" />
    </svg>
);

export const ImageIcon: React.FC<IconProps> = ({ className = "h-5 w-5" }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M15 8h.01" />
        <path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z" />
        <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" />
        <path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l2 2" />
    </svg>
);
