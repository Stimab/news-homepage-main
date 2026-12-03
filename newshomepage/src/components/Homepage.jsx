import Contents from "./Contents";
import Header from "./Header";

export default function Homepage() {
  return (
    <div className="py-7 px-4 font-Inter bg-off-white">
      <div>
        <Header />
      </div>
      <div className="mt-8">
        <Contents />
      </div>
    </div>
  );
}
