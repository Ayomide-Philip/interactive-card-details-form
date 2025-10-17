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
      <div className="absolute flex justify-between flex-col top-0 p-3 h-full">
        <h1>Hello World</h1>
        <h1>Hello World</h1>
      </div>
    </div>
  );
}
