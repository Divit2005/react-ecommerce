import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/home';
import { Products } from './pages/products';
import { ProductDetails } from './pages/productDetails';
import { Cart } from './pages/cart';
import { useState, useEffect } from 'react';

function App() {

   return (


      <BrowserRouter>
         <div className='flex justify-between bg-blue-100 px-8 py-4'>
            <div className='flex justify-center items-center text-4xl font-bold text-blue-900'>
               <p>🛍️My-Store</p>
            </div>
            <div className='flex justify-center items-center space-x-8'>
               <Link to="/" className='hover:scale-105 transition duration-200 hover:text-blue-700 hover:underline text-2xl flex justify-center items-center'>Home</Link>
               <Link to="/Products" className='hover:scale-105 transition duration-200 hover:text-blue-700 hover:underline text-2xl flex justify-center items-center'>Products</Link>
               <Link to="/cart" className='hover:scale-105 transition duration-200 hover:text-blue-700 hover:underline text-2xl flex justify-center items-center'>Cart</Link>
            </div>
         </div>
         <Routes>
            <Route path='/' element={<Home />} />  
            <Route path='/home' element={<Home />} />
            <Route path='/products' element={<Products />} />
            <Route path='/products/:id' element={<ProductDetails />} />
            <Route path='/cart' element={<Cart />} />

         </Routes>
      </BrowserRouter>
   )
}

export default App;