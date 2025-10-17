export default function BackCard({ cardDetails: { cvv } }) {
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
      <p className="absolute top-17 right-8 md:top-24 md:right-12 text-[white] font-semibold font-sans">
        {cvv == 0 ? "000" : cvv}
      </p>
    </div>
  );
}
