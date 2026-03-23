import React from 'react'

export default function MemeCard({ meme }) {
  const { url, author } = meme;

  return (
    <div className="p-4 m-4 border border-gray-600 rounded-md">
      <img src={url} alt="meme" className="w-64 h-64" />
      <p>{author}</p>
    </div>
  )
}
