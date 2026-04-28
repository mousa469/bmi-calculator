import { useState } from "react";
import "./BmiCard.css";
import BmiResult from "./BmiResult";
function BmiCard() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [isInputValid, setIsInputValid] = useState(false);
  const [isHeightEmpty, setIsHeightEmpty] = useState(false);
  const [isWeightEmpty, setIsWeightEmpty] = useState(false);

  function reset() {
    setHeight("");
    setWeight("");
    setIsInputValid(false);
  }

  function handleUserInput(e) {
    e.preventDefault();

    if (height == "") {
      setIsHeightEmpty(true);
      return;
    } else {
      setIsHeightEmpty(false);
    }

    if (weight == "") {
      setIsWeightEmpty(true);
      return;
    } else {
      setIsWeightEmpty(false);
    }

    if (height != "" && weight != "") {
      setIsInputValid(true);
    }
  }

  return (
    <>
      <div className="bmiCard shadow py-3  ">
        <div className="container">
          <p className="text-center text fs-3 fw-bold title mb-5">
            bmi-calculator
          </p>

          <form action="" className="mb-5">
            <div className="unit-container mb-3">
              <label className="fw-semibold ">Units:</label>
              <select name="units" id="units" className="mx-2">
                <option value="metric">Metric (cm,kg)</option>
                <option value="imperial">Imperial (ins,lbs)</option>
              </select>
            </div>

            <div className="mb-3">
              <p htmlFor="" className="fw-semibold mb-2 ">
                Height
              </p>
              <input
                min={0.01}
                step={0.01}
                type="number"
                required
                value={height}
                className="rounded-3 p-2 w-100 input"
                placeholder="Enter height in cm "
                onChange={(e) => setHeight(e.target.value)}
              />
              {isHeightEmpty ? (
                <p className="text-danger ">Height is required</p>
              ) : null}
            </div>

            <div className="mb-4">
              <p htmlFor="" className="fw-semibold mb-2 ">
                Weight
              </p>
              <input
                type="number"
                required
                min={0.1}
                step={0.1}
                value={weight}
                className="rounded-3 p-2 w-100 input"
                placeholder="Enter Weight in Kgs "
                onChange={(e) => setWeight(e.target.value)}
              />
              {isWeightEmpty ? (
                <p className="text-danger ">Weight is required</p>
              ) : null}
            </div>

            <button
              className="btn btn-primary w-100 shadow scale "
              onClick={(e) => handleUserInput(e)}
            >
              Calculate BMI
            </button>
          </form>

          {isInputValid ? (
            <BmiResult weight={weight} height={height} reset={reset} />
          ) : null}
        </div>
      </div>
    </>
  );
}

export default BmiCard;
