import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ShopCategory from './Pages/ShopCategory';
import Shop from './Pages/Shop';
import Product from './Pages/Product';
import Cart from './Pages/Cart'; // ✅ Add this import
import LoginSignup from './Pages/LoginSignup'; // ✅ Add this import

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/Ornamental_plants' element={<ShopCategory category='Ornamental_plants' />} />
          <Route path='/Flowering_plants' element={<ShopCategory category='Flowering_plants' />} />
          <Route path='/Fruiting_plants' element={<ShopCategory category='Fruiting_plants' />} />

          {/* ✅ Product with dynamic route */}
          <Route path='/product/:productId' element={<Product />} />

          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<LoginSignup />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
