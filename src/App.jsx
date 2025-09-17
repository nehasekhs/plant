import './App.css';
import Header from './assets/Header';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './assets/Home';
import Cart from './assets/Cart';
import About from './assets/About';
import CustomerReview from './assets/CustomerReview';
import Footer from './assets/Footer';
import Contact from './assets/Contact';
import Blogs from './assets/Blogs';
import Seeds from './assets/seeds';
import Plants from './assets/Plants';
import HerbSeeds from './assets/HerbSeeds';
import FlowerSeeds from './assets/FlowerSeeds';
import VegetableSeeds from './assets/VegetableSeeds';
import ProductDetails from './assets/ProductDetails';
import CartPage from './assets/CartPage';
import CartSidebar from './components/CartSidebar';


// 1. Import the CartProvider you created
import { CartProvider } from './context/CartContext';
import Checkout from './components/Checkout';


function App() {
  return (
    <BrowserRouter>
      {/* 2. Wrap all components that need cart access in CartProvider */}
      <CartProvider>
        <Header />

        {/* 3. Place CartSidebar here, outside of <Routes> */}
        {/* It is now a layout component that is always present */}
        <CartSidebar />

        <Routes>
          {/* 4. All your <Route> components remain inside <Routes> */}
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/customerreview" element={<CustomerReview />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/footer" element={<Footer />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/seeds" element={<Seeds />} />
          <Route path="/plants" element={<Plants />} />
          <Route path="/herbseeds" element={<HerbSeeds />} />
          <Route path="/flowerseeds" element={<FlowerSeeds />} />
          <Route path="/vegetableseeds" element={<VegetableSeeds />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cartpage" element={<CartPage />} />
          
          {/* ✅ Checkout Route */}
          <Route
            path="/checkout"
            element={
              <div style={{ padding: 20 }}>
                <h2>Plant Shop — Checkout</h2>
                <Checkout amount={199.99} />
              </div>
            }
          />
        

        </Routes>
        
        {/* If your footer is meant to be on every page, it could also go here */}
        {/* <Footer /> */}

      </CartProvider>
    </BrowserRouter>
  );
}

export default App;