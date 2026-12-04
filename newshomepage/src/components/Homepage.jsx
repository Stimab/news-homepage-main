import Contents from "./Contents";
import Header from "./Header";

export default function Homepage() {
  return (
    <div className="pt-7 pb-13 px-4 font-Inter bg-off-white  md:m-auto md:px-0 md:w-[85%] md:pt-10">
      <div>
        <Header />
      </div>
      <div className="mt-8">
        <Contents />
      </div>
    </div>
  );
}
