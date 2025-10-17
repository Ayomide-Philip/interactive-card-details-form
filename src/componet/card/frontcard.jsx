export default function FrontCard({ cardDetails }) {
  const {
    name,
    number,
    expiringDate: { month, year },
  } = cardDetails;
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
        <div className="flex gap-3 items-center">
          <div className="bg-white rounded-full h-10 w-10"></div>
          <div className="border-1 border-white rounded-full h-5 w-5"></div>
        </div>
        <div className="w-full text-white gap-4 flex flex-col">
          <p className="text-center text-2xl md:text-3xl tracking-widest font-semibold">
            {number == 0 || number == "" ? " 0000000000000000" : number}
          </p>
          <div className="flex justify-between">
            <p className="uppercase font-semibold">
              {name !== "" ? name : "Jane Appleseed"}
            </p>
            <p className="font-bold">
              {month == 0 ? `00` : month}/{year == 0 ? `00` : year}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
