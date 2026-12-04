import React from "react";

// Helper function to proxy external images via weserv.nl to bypass CORS/hotlinking locks
const getProxiedImageUrl = (url: string): string => {
  if (!url) return "";
  if (url.startsWith("http")) {
    return `https://images.weserv.nl/?url=${encodeURIComponent(url)}`;
  }
  return url;
};

interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  width?: string | number;
  height?: string | number;
}

// TSEC Shield Logo: Official Thakur Shyamnarayan Engineering College crest
export const TsecLogo: React.FC<LogoProps> = ({ width, height, className, style, ...props }) => {
  return (
    <img
      src="/assets/aistudio/tsec-logo_25fc05d1.webp"
      alt="Thakur Shyamnarayan Engineering College Logo"
      width={width || "100"}
      height={height || "100"}
      className={className}
      style={style}
      {...props}
    />
  );
};

interface RdLogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  width?: string | number;
  height?: string | number;
  hideText?: boolean;
}

// R&D Cell Emblem: Using exact requested direct image URL with white background:
// https://lh3.googleusercontent.com/d/1NHyAVJIm57ymACTqKuvdErZ4-sWOulro
export const RdLogo: React.FC<RdLogoProps> = ({ width, height, className, style, hideText, ...props }) => {
  return (
    <img
      src="https://lh3.googleusercontent.com/d/1NHyAVJIm57ymACTqKuvdErZ4-sWOulro"
      alt="R&D Cell Logo"
      width={width || "100"}
      height={height || "100"}
      className={`bg-white rounded-full ${className || ""}`}
      style={style}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
};

