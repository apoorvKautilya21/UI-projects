import React, { useState } from 'react';
import Body from './components/Body';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import About from './components/About';
import Contact from './components/Contact';
import ProtectedRoutes from './components/ProtectedRoutes';
import Login from './components/Login';
import Accordion from './components/Accordion';
import NestedComments from './components/NestedComments';
import ImageSlider from './components/ImageSlider';
import Pagination from './components/Pagination';

export default function App() {
  const [lang, setLang] = useState('en');

  return (
    <div>
      <header className="text-2xl font-bold px-5 py-5 bg-black text-white text-center flex justify-between items-center">
        <div className="flex gap-10 justify-center items-center">
          <div className="text-xl font-bold">
            Hello world
          </div>
          <select className="bg-black text-white text-sm" value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="sp">Spanish</option>
            <option value="ru">Russian</option>
          </select>
        </div>
        <nav className="flex gap-4 justify-center text-sm">
          <a href="/" className="cursor-pointer border-b-2 border-white">Home</a>
          <a href="/about" className="cursor-pointer border-b-2 border-white">About</a>
          <a href="/contact" className="cursor-pointer border-b-2 border-white">Contact</a>
          <a href="/accordion" className="cursor-pointer border-b-2 border-white">Accordion</a>
          <a href="/nestedcomments" className="cursor-pointer border-b-2 border-white">Nested Comments</a>
          <a href="/imageslider" className="cursor-pointer border-b-2 border-white">Image Slider</a>
          <a href='/pagination' className="cursor-pointer border-b-2 border-white">Pagination</a>
          <a href="/login" className="cursor-pointer border-b-2 border-white">Login</a>
        </nav>
      </header>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/accordion" element={<Accordion />} />
          <Route path="/nestedcomments" element={<NestedComments />} />
          <Route path="/imageslider" element={<ImageSlider />} />
          <Route path="/pagination" element={<Pagination />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
