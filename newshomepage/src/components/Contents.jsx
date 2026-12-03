import WebImage from "./WebImage";

export default function Contents() {
  return (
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
              We dive into the next evolution of the web that claims to put the
              power of the platforms back into the hands of the people. But is
              it really fulfilling its promise?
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
            Private funding by VC firms is down 50% YOY. We take a look at what
            that means.
          </p>
        </div>
      </div>
    </div>
  );
}
