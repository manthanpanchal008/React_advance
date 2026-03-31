import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import { Counter } from './hooks/usestate/Counter'
import FetchData from './hooks/useeffect/FetchData'
import RefExample from './hooks/useref/RefExample'
import Header from './ReactRouter/Header';
import Home from './ReactRouter/Home';
import About from './ReactRouter/About';

function App() {
  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/fetchdata" element={<FetchData />} />
        <Route path="/ref" element={<RefExample />} />
        <Route path="*" element={<h1>PAge not found</h1>} />
      </Routes>
    </>
  )
}

export default App
