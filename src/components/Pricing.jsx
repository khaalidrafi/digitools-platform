export default function Pricing() {
    return (
        <div className="text-center">
            <div className="p-20">
                <div className="mb-10">
                    <h1>Simple, Transparent Pricing</h1>
                    <p>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
                </div>
                <div id="price-cards" className="flex justify-center items-center gap-7 text-left">
                    <div className="price-card">
                        <div className="price-heading">
                            <h2>Starter</h2>
                            <p>Perfect for getting started</p>
                        </div>
                        <p><span className="price">$0</span>/Month</p>
                        <div className="price-features">
                            <p>✅ Access to 10 free tools</p>
                            <p>✅ Basic templates</p>
                            <p>✅ 1 project per month</p>
                            <p>✅ Access to 10 free tools</p>
                        </div>
                        <button className="btn w-full brand-color">Get Started Free</button>
                    </div>
                    <div id="pro-card" className="brand-color indicator">
                        <span className="indicator-item indicator-center badge badge-warning badge-soft">Most Popular</span>
                        <div className="flex gap-5 flex-col">
                            <div className="price-heading">
                                <h2>Pro</h2>
                                <p>Best for professionals</p>
                            </div>
                            <p><span className="price">$29</span>/Month</p>
                            <div className="price-features">
                                <p>✅ Access to all premium tools</p>
                                <p>✅ Unlimited templates</p>
                                <p>✅ Priority support</p>
                                <p>✅ Unlimited projects</p>
                                <p>✅ Cloud sync</p>
                                <p>✅ Advanced analytics</p>
                            </div>
                            <button className="btn w-full overflow-hidden mt-auto">Start Pro Trial</button>
                        </div>
                    </div>
                    
                    <div className="price-card">
                        <div className="price-heading">
                            <h2>Enterprise</h2>
                            <p>For teams and businesses</p>
                        </div>
                        <p><span className="price">$99</span>/Month</p>
                        <div className="price-features">
                            <p>✅ Everything in Pro</p>
                            <p>✅ Team collaboration</p>
                            <p>✅ Custom integrations</p>
                            <p>✅ Dedicated support</p>
                            <p>✅ SLA guarantee</p>
                            <p>✅ Custom branding</p>
                        </div>
                        <button className="btn w-full brand-color">Contact Sales</button>
                    </div>
                </div>
            </div>
            <div className="brand-color p-20">
                <h1>Ready to Transform Your Workflow?</h1>
                <p className="mb-5">Join thousands of professionals who are already using Digitools to work smarter.<br />Start your free trial today.</p>
                <div className="flex gap-2 justify-center">
                    <button className="btn">Explore Products</button>
                    <button className="btn brand-color">View Pricing</button>
                </div>
                <p className="mt-2">14-day free trial • No credit card required • Cancel anytime</p>
            </div>
        </div>
    );
};
