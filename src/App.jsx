import Navbar from "./components/Navbar.jsx";
import Banner from "./components/Banner.jsx";
import Stats from "./components/Stats.jsx";
import Tabs from "./components/Tabs.jsx";
import Product from "./components/Product.jsx";
import Cart from "./components/Cart.jsx";
import Steps from "./components/Steps.jsx";
import Pricing from "./components/Pricing.jsx";
import Footer from "./components/Footer.jsx";
import { useState } from 'react';

import productsData from "./assets/products.json";
import { ToastContainer, Bounce } from 'react-toastify';

import './App.css';

export default function App() {

    const [tab, setTab] = useState('products');
    const [cart, setCart] = useState([]);
    
    return (

        <>
            
            <Navbar cart={cart} />

            <Banner />

            <Stats />

            <Tabs setTab={setTab} cart={cart} />

            {tab === 'products' ?
             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 p-10 sm:p-20 pt-5">
                    {productsData.map((productObject) =>
                        <Product productObject={productObject} cart={cart} setCart={setCart} />
                    )}
                </div>
             :
             <Cart cart={cart} setCart={setCart} />
            }

            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={true}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            
            <Steps />

            <Pricing />

            <Footer />
            
        </>
        
    );
};
