import BackCard from "./card/backcard";
import FrontCard from "./card/frontcard";

export default function CardImage({ cardDetails }) {
  return (
    <>
      <div className="flex relative w-full items-center">
        <img
          src="/images/bg-main-desktop.png"
          alt="bg main"
          className="object-cover h-[400px] md:h-full w-full md:max-w-[350px]"
        />
      </div>
      <FrontCard cardDetails={cardDetails} />
      <BackCard cardDetails={cardDetails} />
    </>
  );
}
