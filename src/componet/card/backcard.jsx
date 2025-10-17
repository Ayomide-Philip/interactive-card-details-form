export default function BackCard() {
  return (
    <div
      className="absolute md:left-30 md:top-5/12 w-[300px] transform md:transition-none -translate-x-1/2 md:translate-0 left-1/2 top-[200px]
       md:w-[400px]"
    >
      <img
        src="/images/bg-card-back.png"
        alt="card back"
        className="rounded-xl object-cover w-full"
      />
    </div>
  );
}
