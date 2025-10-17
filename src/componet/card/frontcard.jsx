export default function FrontCard() {
  return (
    <div
      className="absolute md:left-15 md:top-2/12 w-[300px] transform md:transition-none -translate-x-1/2 md:translate-0 left-5/12 top-[300px] z-10
       md:w-[400px]"
    >
      <img
        src="/images/bg-card-front.png"
        alt="card front"
        className="rounded-xl object-cover w-full"
      />
      <div className="absolute flex justify-between flex-col top-0 p-3 h-full w-full">
        <div className="flex gap-5 items-center">
          <div className="bg-white rounded-full h-10 w-10"></div>
          <div className="border-1 border-white rounded-full h-5 w-5"></div>
        </div>
        <div className="w-full">
          <p>0000 0000 0000 0000</p>
          <div className="flex justify-between">
            <p>Areo Ayomide Philip</p>
            <p>00/00</p>
          </div>
        </div>
      </div>
    </div>
  );
}
