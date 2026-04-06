export default function Tabs({setTab, cart}) {
    return (
        
        <div className="tab-section p-10 sm:px-20 sm:py-10 pb-1 text-center flex flex-col gap-2 items-center">
            <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl">Premium Digital Tools</h1>
                <p className="sm:px-20
lg:px-50 font-light text-sm sm:text-base text-gray">Choose from our curated collection of premium digital products designed
                to boost your productivity and creativity</p>
            </div>
            
            <div className="tabs tabs-sm sm:tabs-md tabs-box rounded-full">
                <input type="radio" name="product-tabs" className="tab rounded-full px-4 sm:py-2 font-bold" onClick={() => setTab('products')} aria-label="Products" defaultChecked />
                <input type="radio" name="product-tabs" className="tab rounded-full px-4 sm:py-2 font-bold" onClick={() => setTab('cart')} aria-label={ "Cart" + (cart.length ? ` (${cart.length})` : "") }/>
            </div>
            
        </div>

    );
};
