import { Bounce, toast } from 'react-toastify';

export default function Cart({ cart, setCart }) {

    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

    function handleCheckout() {
        setCart([]);
        toast.success('Checked out!', {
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

    function removeProduct(product) {
        const newCart = cart.filter((i) => i !== product);
        setCart(newCart);
        toast.success('Product removed from cart!', {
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
    
    return (
        <div className="p-10 sm:p-15 space-y-4">

            <h1>Your Cart</h1>
            
            {cart.length ?
             <>
                 {cart.map((product) => (
                     <div className="flex justify-between p-3 border-gray-400 border-1 rounded-md">
                         <div className="flex items-center gap-5">
                             <div className="p-1 sm:p-3">
                                 <img className="sm:w-11 sm:h-11 w-7 h-7" alt="" src={product.icon}/>
                             </div>
                             <div className="flex flex-col">
                                 <h3 className="text-base sm:text-lg">{product.name}</h3>
                                 <p className="text-sm sm:text-base">${product.price}</p>
                             </div>
                         </div>
                         <button id="rmv-btn" onClick={() => removeProduct(product)} className="btn btn-error btn-soft btn-xs sm:btn-md m-2"><span className="hidden sm:block">Remove</span><span className="sm:hidden text-xs">X</span></button>
                     </div>
                 ))}

                 <p className="flex justify-between"><span className="text-gray-600">Total</span><span className="font-bold text-lg">${totalPrice.toFixed(2)}</span></p>

                 <button onClick={handleCheckout} className="btn w-full brand-color">Proceed to Checkout</button>
             </>
             :
             <p className="text-2xl text-center text-gray-500 px-10 pt-10 pb-5">Cart is empty</p>
            }
        </div>
    );
};
