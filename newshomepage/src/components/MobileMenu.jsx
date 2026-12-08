import closeMenu from "../assets/images/icon-menu-close.svg";

export default function MobileMenu({ onClose }) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="h-full w-[258px] bg-off-white px-6 pt-7"
    >
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="ml-auto block cursor-pointer"
      >
        <img src={closeMenu} alt="" className="h-8 w-8" />
      </button>

      <div className="mt-21 flex flex-col gap-6 text-[18px] leading-none text-very-dark-blue">
        <a href="#home">Home</a>
        <a href="#new">New</a>
        <a href="#popular">Popular</a>
        <a href="#trending">Trending</a>
        <a href="#categories">Categories</a>
      </div>
    </nav>
  );
}
