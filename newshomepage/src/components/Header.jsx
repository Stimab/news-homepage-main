import logo from "../assets/images/logo.svg";
import logoMenu from "../assets/images/icon-menu.svg";

export default function Header() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <span>
          <img src={logo} alt="" className="w-12" />
        </span>
        <span>
          <img src={logoMenu} alt="" />
        </span>
      </div>
    </div>
  );
}
