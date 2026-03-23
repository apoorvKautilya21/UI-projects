import React, { useEffect, useRef, useState } from "react";

export default function Carousel({
  images = [],
  isLoading,
  imagesPerSlide = 3,
  imagesLimit = images.length,
  customPrevButton,
  customNextButton,
}) {
  const imageRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageWidth, setImageWidth] = useState(0);

  useEffect(() => {
    if (images?.length) {
      setCurrentIndex(0);
    }
  }, [images]);

  const prevClick = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  const nextClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  console.log(imageRef?.current?.width, "width");

  return isLoading ? (
    <div>Loading...</div>
  ) : (
    <div
      className="carousel"
      style={{ width: `${imagesPerSlide * imageWidth}px` }}
    >
      <div className="image-container">
        {images.slice(0, imagesLimit).map((image) => (
          <img
            onLoad={() => setImageWidth(imageRef.current.offsetWidth)}
            ref={imageRef}
            key={image.url}
            src={image.url}
            alt={image.title}
            className="image"
          />
        ))}
      </div>
      <button className="btn prev" onClick={prevClick}>
        Prev
      </button>
      <button className="btn next" onClick={nextClick}>
        Next
      </button>
    </div>
  );
}
``;
