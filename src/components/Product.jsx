import { useState } from 'react';
import { ToastContainer, Bounce, toast } from 'react-toastify';

export default function Product({ productObject, cart, setCart }) {

    const [addedCart, setAddedCart] = useState(false);

    function handleCart() {
        setCart([...cart, productObject]);
        setAddedCart(true);
        toast.success('Added to Cart!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
        });
    }

    const badges = {
        "New": 'badge-success',
        "Popular": 'badge-primary',
        "Best Seller": 'badge-warning',
    }

    return (
        <div className="product flex flex-col justify-between gap-3 border-gray-500 border-1 rounded-lg p-5">
            <div className={ "self-end badge badge-soft badge-sm sm:badge-md rounded-full " + badges[productObject.tag]}>{productObject.tag}</div>
            <div className="rounded-full border-gray-200 border-2 w-fit p-2">
                <img className="h-5 w-5 sm:h-10 sm:w-10" src={productObject.icon}/>
            </div>
            <h3>{productObject.name}</h3>
            <p className="font-light text-sm sm:text-md">{productObject.description}</p>
            <p><span className="font-bold text-lg sm:text-xl">${productObject.price}</span>/{productObject.period === "monthly" ? "Mo" : "One-Time"}</p>
            <div className="features text-sm sm:text-md">
                {productObject.features.map((f) => (
                    <p>✅ {f}</p>
                ))}

            </div>
            <button onClick={handleCart} className="btn btn-sm sm:btn-md brand-color w-full">{addedCart ? "Added to Cart" : "Buy Now"}</button>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
        </div>
    );
};
