import WebImage from "./WebImage";
import retroPcs from "../assets/images/image-retro-pcs.jpg";
import topLaptops from "../assets/images/image-top-laptops.jpg";
import gamingGrowth from "../assets/images/image-gaming-growth.jpg";

export default function Contents() {
  return (
    <div>
      <div>
        <div>
          <span>
            <WebImage />
          </span>
          <div className="mt-6">
            <span>
              <p className="text-very-dark-blue text-[2.48rem] font-stretch-50% font-extrabold font-Inter leading-9">
                The Bright Future of Web 3.0?
              </p>
            </span>

            <span>
              <p className="mt-5 text-dark-grayish-blue text-[15px]">
                We dive into the next evolution of the web that claims to put
                the power of the platforms back into the hands of the people.
                But is it really fulfilling its promise?
              </p>
              <button className="mt-5 bg-soft-red text-very-dark-blue font-bold py-2.5 px-6.5 tracking-[0.25rem] text-[15px]">
                READ MORE
              </button>
            </span>
          </div>
        </div>

        <div className="bg-very-dark-blue py-4 px-4 mt-13">
          <div className="text-soft-orange text-[1.9rem] font-bold">New</div>

          <div className="mt-6.5 pb-6 border border-b border-b-grayish-blue">
            <p className="text-white text-[1.3rem] font-bold">
              Hydrogen VS Electric Cars
            </p>
            <p className="text-grayish-blue text-[15px] mt-2.5">
              Will hydrogen-fueled cars ever catch up to EVs?
            </p>
          </div>

          <div className="mt-5 pb-6 border border-b border-b-grayish-blue">
            <p className="text-white text-[1.3rem] font-bold">
              The Downsides of AI Artistry
            </p>
            <p className="text-grayish-blue text-[15px] mt-2.5">
              What are the possible adverse effects of <br></br> on-demand AI
              image generation?
            </p>
          </div>

          <div className="mt-5 pb-3">
            <p className="text-white text-[1.3rem] font-bold">
              Is VC Funding Drying Up?
            </p>
            <p className="text-grayish-blue text-[15px] mt-2.5">
              Private funding by VC firms is down 50% YOY. We take a look at
              what that means.
            </p>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="mt-13 flex flex-col gap-7">
        <div className="flex gap-5">
          <span className="w-[55%]">
            <img src={retroPcs} alt="" />
          </span>

          <span className="-mt-2.5 ">
            <p className="num-style">01</p>
            <p className="items-text1">Reviving Retro PCs</p>
            <p className="items-text2">
              What happens when old PCs are given modern upgrades?
            </p>
          </span>
        </div>

        <div className="flex gap-5">
          <span className="w-[45%]">
            <img src={topLaptops} alt="" />
          </span>

          <span className="-mt-2.5 ">
            <p className="num-style">02</p>
            <p className="items-text1">Top 10 Laptops of 2022</p>
            <p className="items-text2">
              Our best picks for various needs and budgets.
            </p>
          </span>
        </div>

        <div className="flex gap-5">
          <span className="w-[50%]">
            <img src={gamingGrowth} alt="" />
          </span>

          <span className="-mt-2.5 ">
            <p className="num-style">03</p>
            <p className="items-text1">The Growth of Gaming</p>
            <p className="items-text2">
              How the pandemic has sparked fresh opportunities.
            </p>
          </span>
        </div>
      </div>
    </div>
  );
}
