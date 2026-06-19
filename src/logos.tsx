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

// TSEC Shield Logo: Using exact requested direct image URL:
// https://iic.tsecmumbai.in/static/media/TsecLogo.d60cc6b30c8f8dbd8596.png
export const TsecLogo: React.FC<LogoProps> = ({ width, height, className, style, ...props }) => {
  return (
    <img
      src={getProxiedImageUrl("https://iic.tsecmumbai.in/static/media/TsecLogo.d60cc6b30c8f8dbd8596.png")}
      alt="TSEC Logo"
      width={width || "100"}
      height={height || "100"}
      className={className}
      style={style}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
};

interface RdLogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  width?: string | number;
  height?: string | number;
  hideText?: boolean;
}

// R&D Cell Emblem: Using exact requested direct image URL:
// https://lh3.googleusercontent.com/d/1NHyAVJIm57ymACTqKuvdErZ4-sWOulro
export const RdLogo: React.FC<RdLogoProps> = ({ width, height, className, style, hideText, ...props }) => {
  return (
    <img
      src="https://lh3.googleusercontent.com/d/1NHyAVJIm57ymACTqKuvdErZ4-sWOulro"
      alt="R&D Cell Logo"
      width={width || "100"}
      height={height || "100"}
      className={className}
      style={style}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
};

