

import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { PhoneMockup } from './UIComponents';

// --- Screen Carousel Component ---
interface ScreenCarouselProps {
  images: string[];
  labels?: string[]; // Optional custom labels for steps
  basePath?: string;
  title?: string;    // Title for the Phone Mockup header
}

const ScreenCarousel = ({ 
  images, 
  labels = [], 
  basePath = "assets/uipages", 
  title = "App Screen" 
}: ScreenCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [errorImages, setErrorImages] = useState<Set<string>>(new Set());
  const [retryPaths, setRetryPaths] = useState<Record<string, boolean>>({});

  const currentImage = images[currentIndex];

  // Image Path Logic
  const getImgSrc = (img: string) => {
    if (retryPaths[img]) {
        return `/public/${basePath}/${img}`;
    }
    return `/${basePath}/${img}`;
  };

  const handleImageError = (imgName: string) => {
    if (!retryPaths[imgName]) {
        console.log(`Retrying image with /public prefix: ${imgName}`);
        setRetryPaths(prev => ({ ...prev, [imgName]: true }));
    } else {
        console.error(`Failed to load image after retry: ${imgName}`);
        setErrorImages(prev => new Set(prev).add(imgName));
    }
  };

  const isError = errorImages.has(currentImage);
  const imageSrc = getImgSrc(currentImage);

  return (
    <div className="flex flex-col items-center w-full">
      {/* 1. The Phone Device */}
      <PhoneMockup label={title} className="h-[700px] w-[350px] shadow-2xl">
        <div className="w-full h-full bg-slate-50 relative overflow-y-auto no-scrollbar">
          {!isError ? (
              <img 
                key={`${currentImage}-${retryPaths[currentImage] ? 'retry' : 'initial'}`}
                src={imageSrc} 
                alt={`Screen step ${currentIndex + 1}`}
                className="w-full h-auto min-h-full object-cover object-top animate-in fade-in duration-300"
                onError={() => handleImageError(currentImage)}
              />
          ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100 text-slate-400">
                  <div className="mb-4 text-4xl">📁</div>
                  <p className="font-bold text-xs uppercase tracking-widest mb-2">File Not Found</p>
                  <p className="text-[10px] break-all font-mono bg-slate-200 p-2 rounded">
                      {basePath}/{currentImage}
                  </p>
              </div>
          )}
        </div>
      </PhoneMockup>

      {/* 2. External Navigation Controls (Only if > 1 image) */}
      {images.length > 1 && (
        <div className="mt-8 md:mt-10 w-full px-2 sm:px-4">
            <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 mx-auto max-w-md lg:max-w-xl">
              {images.map((_, idx) => {
                const label = labels[idx] || `${idx + 1}`;
                const isActive = idx === currentIndex;
                
                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`
                      px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap border-2
                      ${isActive 
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-105' 
                        : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-800'}
                    `}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
        </div>
      )}
    </div>
  );
};

// --- Exported Screens with Labels ---

export const LanguageScreen = () => (
  <ScreenCarousel 
    title="Language Choice"
    images={['language.png']}
    labels={['Selection']}
  />
);

export const VerificationScreen = () => (
  <ScreenCarousel 
    title="Verification"
    images={[
      'verify_1.png', 
      'verify_2.png', 
      'verify_4.png'
    ]}
    labels={[
      '1. Intro', 
      '2. Mobile + ID', 
      '3. Verified Badge'
    ]} 
  />
);

export const VoiceListingScreen = () => (
  <ScreenCarousel 
    title="Create Listing"
    images={[
      'listing_1.png', 
      'listing_2.png', 
      'listing_2_2.png', 
      'listing_3.png', 
      'listing_4.png', 
      'listing_5.png'
    ]}
    labels={[
      'Start',
      'Speak',
      'Details',
      'Photos',
      'Price',
      'Success'
    ]} 
  />
);

export const SubsidyScreen = () => (
  <ScreenCarousel 
    title="Subsidy Alert"
    images={['subsidy_1.png']}
    labels={['Details']}
  />
);

export const GroupBookingScreen = () => (
  <ScreenCarousel 
    title="Group Booking"
    images={[
      'group_1.png', 
      'group_2.png', 
      'group_3.png', 
      'group_4.png'
    ]} 
    labels={[
      '1. Service',
      '2. Add Members',
      '3. Split Cost',
      '4. Success'
    ]}
  />
);

export const DiscoveryScreen = () => (
  <ScreenCarousel 
    title="Discovery"
    images={[
      'discovery_1.png', 
      'tractor.png', 
      'drone.png', 
      'labour.png', 
      'messaging_1.png'
    ]} 
    labels={[
      'Search',
      'Tractor',
      'Drone',
      'Labor',
      'Chat'
    ]}
  />
);

export const DashboardScreen = () => (
  <ScreenCarousel 
    title="Dashboard"
    images={[
      'dashboard_1.png', 
      'dashboard_2.png', 
      'mylistings_1.png', 
      'payouts_1.png', 
      'dashboard_3.png', 
      'profile_1.png', 
      'dashboard_4.png'
    ]}
    labels={[
      'Home',
      'Bookings',
      'Listings',
      'Wallet',
      'Stats',
      'Profile',
      'Offline'
    ]} 
  />
);
