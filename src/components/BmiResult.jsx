// import { useEffect, useState } from "react";
import "./BmiResult.css";

function BmiResult({ weight, height, reset }) {
  let result = ((weight / (height * height)) * 10000).toFixed(2);

  let bmiClassification;
  let BmiResult;
  let progress;

  if (result <= 18.5) {
    BmiResult = (
      <p className="fs-1 fw-bold text-primary result m-0">{result}</p>
    );
    bmiClassification = (
      <p className="text-primary border fw-semibold py-2 rounded-3">
        Underweight
      </p>
    );
    progress = <div className="progress-bar w-25"></div>;
  } else if (result > 18.5 && result <= 24.9) {
    BmiResult = (
      <p className="fs-1 fw-bold text-primary  text-success result m-0">
        {result}
      </p>
    );
    bmiClassification = (
      <p className="text-primary border fw-semibold  text-success py-2 rounded-3">
        Normal weight
      </p>
    );
    progress = <div className="progress-bar bg-success w-50"></div>;
  } else if (result > 25 && result <= 29.9) {
    BmiResult = (
      <p className="fs-1 fw-bold text-warning result m-0">{result}</p>
    );
    bmiClassification = (
      <p className="text-primary border fw-semibold text-warning py-2 rounded-3">
        Overweight
      </p>
    );
    progress = <div className="progress-bar bg-warning w-75"></div>;
  } else {
    BmiResult = <p className="fs-1 fw-bold text-danger result m-0">{result}</p>;
    bmiClassification = (
      <p className="text-primary border fw-semibold py-2 rounded-3 text-danger">
        Obesity
      </p>
    );
    progress = <div className="progress-bar bg-danger w-100"></div>;
  }
  return (
    <>
      <div className="text-center border container py-3  rounded-3 result-container">
        {BmiResult}
        <p className="fs-5 fw-semibold">is Your-Bmi</p>

        {bmiClassification}

        <div className="progress mb-3">{progress}</div>

        <button className="btn btn-secondary w-100 scale " onClick={reset}>
          Reset
        </button>
      </div>
    </>
  );
}

export default BmiResult;
