import PlayIcon from "../assets/Play.png";
import BannerImage from "../assets/banner.png";

export default function Banner() {
  return (
      <div className="flex flex-col-reverse sm:flex-row p-8 gap-10 items-center md:p-15 md:gap-25">
          <div className="text-center sm:text-left space-y-5">
          <h1 className="md:text-6xl font-bold">
          Supercharge Your Digital Workflow
        </h1>
        <p>
          Access premium AI tools, design assets, templates, and productivity software—all in one place. Start creating faster today.
        </p>
              <div className="banner-btn flex justify-center sm:justify-normal gap-2">
            <button className="btn btn-sm md:btn-md brand-color">Explore Products</button>
            <button className="btn btn-sm md:btn-md border-purple-500 border-2">
              <img alt="" src={PlayIcon} />
            Watch Demo
          </button>
        </div>
      </div>
          <img className="w-full sm:w-[35vw]" alt="" src={BannerImage} />
    </div>
  );
}
