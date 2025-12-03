import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import LoginSignup from './Pages/loginSignup';
import Cart from './Pages/Cart'; // Make sure this exists
import Footer from './Components/Footer/Footer';
import men_banner from './Components/Assets/banner_mens.png'
import Women_banner from './Components/Assets/banner_women.png'
import kid_banner from './Components/Assets/banner_kids.png'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Shop/>}/>
          <Route path='/Mens' element={<ShopCategory banner={men_banner} category="men"/>}/>
          <Route path='/Womens' element={<ShopCategory banner={Women_banner} category="women"/>}/>
          <Route path='/Kids' element={<ShopCategory banner={kid_banner} category="kid"/>}/>
          <Route path='/product/:productId' element={<Product/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/login' element={<LoginSignup/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
