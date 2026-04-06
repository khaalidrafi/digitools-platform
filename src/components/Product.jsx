import { useState } from 'react';
import { Bounce, toast } from 'react-toastify';

export default function Product({ productObject, cart, setCart }) {

    const [addedCart, setAddedCart] = useState(false);

    function handleCart() {
        setCart([...cart, productObject]);
        setAddedCart(true);
        toast.success('Product added to cart!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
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
            <p className="font-light text-sm sm:text-base">{productObject.description}</p>
            <p><span className="font-bold text-lg sm:text-xl">${productObject.price}</span>/{productObject.period === "monthly" ? "Mo" : "One-Time"}</p>
            <div className="features text-sm sm:text-base">
                {productObject.features.map((f) => (
                    <p className="flex gap-2"><span>✅</span><span>{f}</span></p>
                ))}

            </div>
            <button onClick={handleCart} className="btn btn-sm sm:btn-md brand-color w-full">{addedCart ? "Added to Cart" : "Buy Now"}</button>
            
        </div>
    );
};
