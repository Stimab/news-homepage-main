import WebImageMobile from "../assets/images/image-web-3-mobile.jpg";
import WebImageDesktop from "../assets/images/image-web-3-desktop.jpg";

export default function WebImage() {
  return (
    <div>
      <span>
        <img src={WebImageMobile} alt="" className="w-auto" />
      </span>

      <span>
        <img
          src={WebImageDesktop}
          alt=""
          className="hidden
        "
        />
      </span>
    </div>
  );
}
