export default function Navbar({ cart }) {
    return (
        <div className="navbar font-bold bg-base-100 shadow-sm lg:px-15">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><a>Products</a></li>
                        <li><a>Features</a></li>
                        <li><a>Pricing</a></li>
                        <li><a>Testimonials</a></li>
                        <li><a>FAQ</a></li>
                    </ul>
                </div>
                <a className="px-1">
                    <img className="w-[23vw] md:w-40 md:h-20" alt="" src="/digitoolslogo.svg"/>
                </a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">

                    <li><a>Products</a></li>
                    <li><a>Features</a></li>
                    <li><a>Pricing</a></li>
                    <li><a>Testimonials</a></li>
                    <li><a>FAQ</a></li>

                </ul>
            </div>
            <div className="navbar-end w-[45vw] flex gap-1">
                
                <button className="btn btn-ghost btn-circle">
                    <div className="indicator">
                        <img alt="" src="/shopping-cart.png" />
                        {cart.length ? <span className="badge badge-xs badge-primary indicator-item">{cart.length}</span> : null}
                    </div>
                </button>
                <div className="flex items-baseline gap-3">
                    <a className="text-sm md:text-base">Login</a>
                    <a className="btn btn-sm md:btn-md mr-2 brand-color">Get Started</a>
                </div>
            </div>
        </div>
    );
};
