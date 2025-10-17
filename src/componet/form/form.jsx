import { useState } from "react";
import CardDetails from "./cardDetails";
import CardNumber from "./cardNumber";
import CardName from "./userName";

export default function Form({ setCardDetails, userCardDetails }) {
  const [formSubmited, setFormSubmited] = useState(false);
  const [error, setError] = useState({ type: "", message: "" });
  const {
    name,
    number,
    expiringDate: { month, year },
    cvv,
  } = userCardDetails;
  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() == "") {
      setError(() => ({ type: "name", message: "Field can't be blank" }));
      return;
    }

    if (!number) {
      setError(() => ({ type: "number", message: "Field cant be empty" }));
      return;
    }

    if (number.length !== 16) {
      setError(() => ({
        type: "number",
        message: `It shouldnt be ${
          number.length < 16
            ? `less than 16 remaining ${16 - number.length}`
            : `more than 16 remaining ${number.length - 16}`
        }`,
      }));
      return;
    }

    if (!Number(number)) {
      setError(() => ({
        type: "number",
        message: "Wrong Format, Number only",
      }));
      return;
    }

    if (!month || month == 0) {
      setError(() => ({
        type: "month",
        message: "Field can't be blank",
      }));
      return;
    }

    if (month > 12) {
      setError(() => ({
        type: "month",
        message: "Invalid Month",
      }));
      return;
    }

    if (!year) {
      setError(() => ({ type: "year", message: "Field can't be blank" }));
      return;
    }

    if (year > 99) {
      setError(() => ({
        type: "year",
        message: "Invalid Year",
      }));
      return;
    }

    if (!cvv) {
      setError(() => ({ type: "cvv", message: "Field cant be empty" }));
      return;
    }

    if (cvv > 999) {
      setError(() => ({ type: "cvv", message: "Invalid CVV" }));
      return;
    }

    return setFormSubmited(true);
  }
  return (
    <div className={`w-full flex items-center  mt-20 md:mt-0 p-5`}>
      {!formSubmited ? (
        <form className="flex flex-col gap-3 w-md" onSubmit={handleSubmit}>
          <CardName setCardDetails={setCardDetails} error={error} />
          <CardNumber setCardDetails={setCardDetails} error={error} />
          <CardDetails setCardDetails={setCardDetails} error={error} />
          <button
            type="submit"
            className="bg-[hsl(278,68%,11%)] p-3 rounded-xl text-white cursor-pointer"
          >
            Confirm
          </button>
        </form>
      ) : (
        <div className="flex flex-col gap-3 w-full">
          <div className="flex flex-col items-center">
            <img src="/images/icon-complete.svg" alt="" className="h-15 w-15" />
            <h1 className="text-3xl text-[hsl(278,68%,11%)] font-[600]">
              Thank You
            </h1>
            <p className="font-light">We have added your card details</p>
          </div>
          <button
            type="button"
            className="bg-[hsl(278,68%,11%)] p-3 rounded-xl  text-white cursor-pointer"
          >
            Continue
          </button>
        </div>
      )}
    </div>
  );
}
