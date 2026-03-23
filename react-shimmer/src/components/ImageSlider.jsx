import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { IMAGES } from '../utils/constants';

export default function ImageSlider() {
  const [currentImage, setCurrentImage] = useState(0);
  const intervalRef = useRef(null);

  const handleNext = () => {
    setCurrentImage(currentImage => (currentImage + 1) % IMAGES.length);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      handleNext();
    }, 2000);
  };

  const handlePrevious = () => {
    setCurrentImage(currentImage => (currentImage - 1 + IMAGES.length) % IMAGES.length);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      handleNext();
    }, 2000);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      handleNext();
    }, 2000);

    return () => clearInterval(intervalRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const prevImage = IMAGES[(currentImage - 1 + IMAGES.length) % IMAGES.length];
  const nextImage = IMAGES[(currentImage + 1) % IMAGES.length];
  // previous and next image should be half visible

  return (
    <div className="flex items-center justify-center gap-4 mt-10">
      <button onClick={handlePrevious}><ChevronLeftIcon className="w-20 h-20 cursor-pointer" /></button>
      <div className="relative w-[1000px] h-[400px] rounded-md flex items-center justify-center overflow-hidden gap-4">
        <img src={prevImage} alt="image" className="w-[800px] h-[400px] rounded-md" />
        <img src={IMAGES[currentImage]} alt="image" className="w-[800px] h-[400px] rounded-md" />
        <img src={nextImage} alt="image" className="w-[800px] h-[400px] rounded-md" />
      </div>
      <button onClick={handleNext}><ChevronRightIcon className="w-20 h-20 cursor-pointer" /></button>
    </div>
  );
}
