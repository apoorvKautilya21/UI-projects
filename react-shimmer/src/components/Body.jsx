import React, { useEffect, useState } from 'react';
import MemeCard from './MemeCard';
import Shimmer from './Shimmer';

export default function Body() {
  const [memes, setMemes] = useState([]);
  const [showShimmer, setShowShimmer] = useState(false);

  useEffect(() => {
    fetchApi();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchApi = async () => {
    setShowShimmer(true);
    const response = await fetch('https://meme-api.com/gimme/20');
    const data = await response.json();
    setShowShimmer(false);
    setMemes(currentMemes => [ ...currentMemes, ...data.memes ]);
  };
  
  const handleScroll = () => {
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight) {
      fetchApi();
    }
  };

  return (
    <div className="flex flex-wrap">
      {memes.map((meme, index) => (
        <MemeCard key={index} meme={meme} />
      ))}

      {showShimmer && <Shimmer />}
    </div>
  );
}
