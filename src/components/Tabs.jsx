export default function Tabs({setTab, cart}) {
    return (
        
        <div className="tab-section px-20 py-10 text-center flex flex-col gap-2 items-center">
            <div className="heading px-80 space-y-1">
                <h1>Premium Digital Tools</h1>
                <p className="font-light text-gray">Choose from our curated collection of premium digital products designed
                to boost your productivity and creativity.</p>
            </div>
            
            <div className="tabs tabs-box">
                <input type="radio" name="product-tabs" className="tab" onClick={() => setTab('products')} aria-label="Products" defaultChecked />
                <input type="radio" name="product-tabs" className="tab" onClick={() => setTab('cart')} aria-label={ "Cart" + (cart.length ? ` (${cart.length})` : "") }/>
            </div>
            
        </div>

    );
};
