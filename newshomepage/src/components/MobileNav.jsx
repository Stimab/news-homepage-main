import MobileMenu from "./MobileMenu";

export default function MobileNav({ onClose }) {
  return (
    <div
      role="presentation"
      className="fixed inset-0 z-50 flex justify-end bg-very-dark-blue/65 md:hidden"
      onClick={onClose}
    >
      <div onClick={(event) => event.stopPropagation()}>
        <MobileMenu onClose={onClose} />
      </div>
    </div>
  );
}
