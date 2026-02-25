import { useState, useEffect } from "react";
import "./App.css";
import data, { type TargetData } from "./checkouts-data";

const SpecialKey = {
  Clear: "Clr",
  Backspace: "←",
} as const;

type SpecialKey = (typeof SpecialKey)[keyof typeof SpecialKey];
type Key = number | SpecialKey;

function App() {
  function colorSetter(dart: string) {
    if (dart[0] === "D" || dart[0] === "T") {
      dart = dart.substring(1);
    }

    return greenNumbers.includes(dart);
  }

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
      setCheckouts(data[0]);
    }

    if (targetAsNumber === 1 || targetAsNumber > 170) {
      setCheckouts(null);
      return;
    }

    if (targetAsNumber > 1 && targetAsNumber <= 170) {
      const filteredCheckout = data.find(
        (d) =>
          d.target === targetAsNumber &&
          !(
            (dartAmount === 2 && d.twoDarts.length === 0) ||
            (dartAmount === 3 && d.threeDarts.length === 0)
          ),
      );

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
      setCheckouts(filteredCheckout as TargetData);
      console.log("here:", filteredCheckout);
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

  //prettier-ignore
  const greenNumbers: string[] = ["1", "4", "5", "6", "9", "11", "15", "16", "17", "19", "25"];
  // const redNumbers: string[] = ["2", "3", "7", "8", "10", "12", "13", "14", "18", "20"]

  // prettier-ignore
  const keys: Key[] = [1, 2, 3, 4, 5, SpecialKey.Backspace, 6, 7, 8, 9, 0, SpecialKey.Clear];

  const [dartAmount, setDartAmount] = useState(3);
  const [target, setTarget] = useState("0");
  const [checkouts, setCheckouts] = useState<TargetData | null>(null);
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
            {checkouts ? (
              checkouts[dartAmount === 3 ? "threeDarts" : "twoDarts"].length >
              0 ? (
                checkouts[dartAmount === 3 ? "threeDarts" : "twoDarts"].map(
                  (checkout, checkoutIndex) => (
                    <p key={checkoutIndex} className="checkout-line">
                      {checkout.checkout.map((dart, dartIndex) => (
                        <span
                          //prettier-ignore
                          style={{ color: colorSetter(dart) ? "#1b8703" : "red"}}
                          key={dartIndex}
                          className="checkout-individual-score"
                        >
                          {dart}
                        </span>
                      ))}
                    </p>
                  ),
                )
              ) : (
                //both arrays are empty, so it must be zero
                <p></p>
              )
            ) : (
              <p className="checkout-line invalid">
                Not possible to checkout with {dartAmount} darts
              </p>
            )}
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
