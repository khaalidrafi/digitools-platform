import { useState } from 'react';

export default function Product({ productObject, cart, setCart }) {

    const [addedCart, setAddedCart] = useState(false);

    function handleCart() {
        setCart([...cart, productObject]);
        setAddedCart(true);
    }

    const badges = {
        "New": 'badge-success',
        "Popular": 'badge-primary',
        "Best Seller": 'badge-warning',
    }

    return (
        <div className="product flex flex-col justify-between gap-3 border-gray-500 border-1 rounded-lg p-5">
            <div className={ "self-end badge badge-soft " + badges[productObject.tag]}>{productObject.tag}</div>
            <div className="rounded-full border-gray-200 border-2 w-fit p-3">
                <img className="h-10 w-10" src={productObject.icon}/>
            </div>
            <h3>{productObject.name}</h3>
            <p className="font-light">{productObject.description}</p>
            <p><span className="font-bold text-xl">${productObject.price}</span>/{productObject.period === "monthly" ? "Mo" : "One-Time"}</p>
            <div className="features">
                {productObject.features.map((f) => (
                    <p>✅ {f}</p>
                    ))}

            </div>
            <button onClick={handleCart} className="btn brand-color w-full">{addedCart ? "Added to Cart" : "Buy Now"}</button>
        </div>
        );
};
