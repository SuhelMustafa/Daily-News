import MarqueeLib from "react-fast-marquee";
const Marquee = MarqueeLib.default ?? MarqueeLib;

function LatestNews() {
  return (
    <div className="flex items-center gap-4 bg-base-200 p-3">
      <p className="text-base bg-secondary px-3 py-3">latest</p>

      <Marquee className="flex gap-2" pauseOnHover={true}>
        <p className="font-semibold">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequuntur
          reprehenderit enim ipsam distinctio ipsa quia autem, ad obcaecati
          debitis!
        </p>
        <p className="font-semibold">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequuntur
          reprehenderit enim ipsam distinctio ipsa quia autem, ad obcaecati
          debitis!
        </p>
        <p className="font-semibold">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequuntur
          reprehenderit enim ipsam distinctio ipsa quia autem, ad obcaecati
          debitis!
        </p>
      </Marquee>
    </div>
  );
}

export default LatestNews;
