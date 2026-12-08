import Contents from "./Contents";
import Header from "./Header";
import MobileNav from "./MobileNav";
import { useState } from "react";

export default function Homepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-off-white px-4 pt-7 pb-13 font-Inter md:m-auto md:w-[83%] md:px-0 md:pt-10">
      <div>
        <Header onOpenMenu={() => setIsMenuOpen(true)} />
      </div>
      <div className="mt-8">
        <Contents />
      </div>
      {isMenuOpen && <MobileNav onClose={() => setIsMenuOpen(false)} />}
    </div>
  );
}
