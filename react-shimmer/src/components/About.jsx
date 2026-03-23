import React from 'react';
import { LANGUAGES } from '../utils/constants';

export default function About({ lang }) {
  const { title, description } = LANGUAGES[lang] || LANGUAGES.en;
  return (
    <div>
        <h1>{title}</h1>
        <p>{description}</p>
    </div>
  )
}
