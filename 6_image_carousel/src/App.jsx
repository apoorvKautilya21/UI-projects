import { useState } from "react";
import "./App.css";
import Carousel from "./components/Carousel";

function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchImages = async (imageLimit) => {
    setIsLoading(true);
    try {
      const response = await fetch(`https://meme-api.com/gimme/${imageLimit}`);
      const data = await response.json();

      setImages(data.memes);
    } catch (err) {
      console.log("Error fetching images:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useState(() => {
    fetchImages(8);
  }, []);

  return (
    <div className="carousel-container">
      <Carousel
        images={images}
        isLoading={isLoading}
        // imagesPerSlide={}
        // imagesLimit={}
        // customPrevButton={ }
        // customNextButton={ }
      />
    </div>
  );
}

export default App;
