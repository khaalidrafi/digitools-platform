import PlayIcon from "../assets/Play.png";
import BannerImage from "../assets/banner.png";

export default function Banner() {
  return (
    <div className="p-20 flex items-center gap-35">
      <div className="space-y-5">
        <h1 className="text-6xl font-bold">
          Supercharge Your Digital Workflow
        </h1>
        <p>
          Access premium AI tools, design assets, templates, and productivity software—all in one place. Start creating faster today.
        </p>
        <div className="banner-btn flex gap-2">
          <button className="btn brand-color">Explore Products</button>
          <button className="btn border-purple-500 border-2">
            <img alt="" src={PlayIcon} />
            Watch Demo
          </button>
        </div>
      </div>
      <img alt="" src={BannerImage} />
    </div>
  );
}
