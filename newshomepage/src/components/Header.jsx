import logo from "../assets/images/logo.svg";
import logoMenu from "../assets/images/icon-menu.svg";
import NavDesktop from "./NavDesktop";

export default function Header({ onOpenMenu }) {
  return (
    <div>
      <div className="flex justify-between items-center">
        <span>
          <img src={logo} alt="" className="w-12" />
        </span>
        <span>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={onOpenMenu}
            className="cursor-pointer md:hidden"
          >
            <img src={logoMenu} alt="" />
          </button>
          <NavDesktop />
        </span>
      </div>
    </div>
  );
}
