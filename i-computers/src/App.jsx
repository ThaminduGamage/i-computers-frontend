
import HomePage from '../pages/homePage';
import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/header';

function App(){
  

  return (
   
     <div className= "w-full h-screen bg-gray-200">
      <BrowserRouter>
        <Routes>
         <Route path="/" element={<Header/>} />
         <Route path="/login" element={<h1>LoginPage</h1>} />
         <Route path="/register" element={<h1>RegisterPage</h1>} />
         <Route path="/admin" element={<h1>AdminPage</h1>} />
        </Routes>
      </BrowserRouter>
      
     </div>
    
  )
}

export default App
