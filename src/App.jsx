import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Blog from './Components/Blog';
import Aboute from './Components/Aboute';
import Section from './Components/Section';
import Contact from './Components/Contact';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

import Shop1 from './Components/Shop1';
import CartProvider from './Components/CartProvider';


function App() {
    return (
        <CartProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Section />} />
                    <Route path="/shop" element={<Shop1 />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/about" element={<Aboute />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
                <Footer />
            </BrowserRouter>
        </CartProvider>
    );
}

export default App;