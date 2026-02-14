import { useState, useEffect } from "react";
import "./App.css";
import data from "./checkouts-data";

const SpecialKey = {
  Clear: "Clr",
  Backspace: "←",
} as const;

type SpecialKey = (typeof SpecialKey)[keyof typeof SpecialKey];
type Key = number | SpecialKey;

function App() {
  function appendNumber(value: number) {
    setTarget((prevVal) => {
      if (prevVal == "0" && value == 0) {
        return "0";
      }
      if (prevVal == "0") {
        return String(value);
      }
      if (prevVal.length < 3) {
        return `${prevVal}${value}`;
      }
      return prevVal;
    });
  }

  function backspaceTarget() {
    setTarget((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
  }

  function clearTarget() {
    setTarget("0");
  }

  function updateCheckoutsText() {
    console.log("updated");

    const targetAsNumber = Number(target);

    if (targetAsNumber === 0) {
      setCheckouts([
        ["T40", "T40", "D50"],
        ["T40", "T40", "D50"],
      ]);
    }

    if (targetAsNumber === 1 || targetAsNumber > 501) {
      setCheckouts([["Unable to calculate"]]);
      return;
    }

    if (targetAsNumber > 1 && targetAsNumber <= 501) {
      const filteredCheckouts = data.filter((d) => d.target === targetAsNumber);

      // {
      //     target: 80,
      //     twoDarts: [
      //       { checkout: ["D20", "D20"], note: "" },
      //       { checkout: ["T20", "D10"], note: "" },
      //     ],
      //     threeDarts: [
      //       { checkout: ["T20", "D10"], note: "If Single 20 is hit → Go 20 then D20"},
      //     ],
      //   },

      console.log(filteredCheckouts);
      setCheckouts([[target]]);
    }
  }

  function handleKeyPress(key: Key) {
    if (key === SpecialKey.Clear) {
      clearTarget();
    } else if (key === SpecialKey.Backspace) {
      backspaceTarget();
    } else {
      appendNumber(key);
    }
  }

  function handleDartAmountToggle() {
    setDartAmount((prevVal) => (prevVal === 3 ? 2 : 3));
  }

  // prettier-ignore
  const keys: Key[] = [1, 2, 3, 4, 5, SpecialKey.Backspace, 6, 7, 8, 9, 0, SpecialKey.Clear];

  const [dartAmount, setDartAmount] = useState(3);
  const [target, setTarget] = useState("0");
  const [checkouts, setCheckouts] = useState([[""], [""]]);
  useEffect(() => {
    //Runs on the first render
    //And any time any dependency value changes
    updateCheckoutsText();
  }, [target, dartAmount]);

  useEffect(() => {
    console.log("Dart amount changed to:", dartAmount);
  }, [dartAmount]);

  return (
    <>
      <div className="outer-main-wrapper">
        <div className="main-body">
          <div className="top-bar">
            <p className="in-hand-label">
              Darts in hand: <span>{dartAmount}</span>
            </p>
            <label className="switch">
              <input
                type="checkbox"
                name="dartAmount"
                checked={dartAmount === 3}
                onChange={handleDartAmountToggle}
              />
              <span className="slider round"></span>
            </label>
          </div>

          <div className="target-number-wrapper">
            <p className="target-text">Target</p>
            <div className="target-number">{target}</div>
          </div>
          <div className="checkout-text-container">
            {checkouts.map((checkout, checkoutIndex) => (
              <p key={checkoutIndex} className="checkout-line">
                {checkout.map((dart, dartIndex) => (
                  <span key={dartIndex} className="checkout-individual-score">
                    {dart}
                  </span>
                ))}
              </p>
            ))}
          </div>

          <div className="number-button-grid">
            {keys.map((key, i) => (
              <button
                key={i}
                className="number-button"
                onClick={() => handleKeyPress(key)}
              >
                <span className="short-key">{key}</span>
                <span className="long-key">
                  {key === SpecialKey.Clear ? "Clear" : key}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
