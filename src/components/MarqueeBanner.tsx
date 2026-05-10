import React from 'react';

const MarqueeBanner: React.FC = () => {
  const text = "⚡ FLASH SALE: 20% OFF on all Custom Mugs! Use code: GIFT20 | New arrivals in Personalized Stationery are now live! 🌟 FLASH SALE: 20% OFF on all Custom Mugs! Use code: GIFT20 | New arrivals in Personalized Stationery are now live! ";

  return (
    <div className="bg-gray-900 text-white text-sm py-2">
      <div className="flex animate-marquee">
        <span className="px-3 whitespace-nowrap md:whitespace-normal">{text}</span>
        <span className="px-3 whitespace-nowrap md:whitespace-normal">{text}</span>
      </div>
    </div>
  );
};

export default MarqueeBanner;
