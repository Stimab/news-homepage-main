import logo from "../assets/images/logo.svg";
import logoMenu from "../assets/images/icon-menu.svg";
import NavDesktop from "./NavDesktop";

export default function Header() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <span>
          <img src={logo} alt="" className="w-12" />
        </span>
        <span>
          <img src={logoMenu} alt="" className="md:hidden" />
          <NavDesktop />
        </span>
      </div>
    </div>
  );
}
