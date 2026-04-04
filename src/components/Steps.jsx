import UserIcon from "../assets/user.png";
import PkgIcon from "../assets/package.png";
import RocketIcon from "../assets/rocket.png";

export default function Steps() {
    return (
        <div className="bg-[#f9fafcFF] p-10 md:p-20 text-center">
            <div id="steps-heading" className="mb-10">
                <h1>Get Started in 3 Steps</h1>
                <p>Start using premium digital tools in minutes, not hours.</p>
            </div>
            <div id="step-cards" className="flex flex-col md:flex-row gap-5">
                <div className="step-card">
                    <div className="step">01</div>
                    <div className="step-title">
                        <div className="step-icon">
                            <img alt="" src={UserIcon}/>
                        </div>
                        <h3>Create Account</h3>
                    </div>
                    <p>Sign up for free in seconds. No credit card required to get started.</p>
                </div>
                <div className="step-card">
                    <div className="step">02</div>
                    <div className="step-title">
                        <div className="step-icon">
                            <img alt="" src={PkgIcon}/>
                        </div>
                        <h3>Choose Products</h3>
                    </div>
                    <p>Browse our catalog and select the tools that fit your needs.</p>
                </div>
                <div className="step-card">
                    <div className="step">03</div>
                    <div className="step-title">
                        <div className="step-icon">
                            <img alt="" src={RocketIcon}/>
                        </div>
                        <h3>Start Creating</h3>
                    </div>
                    <p>Download and start using your premium tools immediately.</p>
                </div>
            </div>
        </div>
    );
};
