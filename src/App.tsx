import { useState } from "react";
import { useEffect } from "react";
import './App.css'

function App() {

  const [coinSpinning, setCoinSpinning] = useState(true);
  const [monedaIsCara, setMonedaIsCara] = useState(true);
  const clickHandler = () => {
    const result = Math.random() < 0.5 ? "Heads" : "Tails";
    setMonedaIsCara(result === "Heads");
  }

  useEffect(() => {
    setCoinSpinning(true);

    const timer = setTimeout(() => {
      setCoinSpinning(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [monedaIsCara]);

  return (
    <>
      <section className="page">
        <div className="content">
          <h1 className="t1">Flip the coin</h1>
          <h2 className="t2">Press the coin or the button to flip the coin</h2>
          <div className="coin">
            <div className="coinSwap">
              <img
                className={coinSpinning ? "coinSwap spin" : "coinSwap"}
                onClick={clickHandler}
                src={monedaIsCara ? "/heads.svg" : "/tails.svg"}
              />
              <div className="coinShadow">
                <img src="/shadow.svg" alt="coin shadow" />
              </div>
              <div>
                {monedaIsCara ? <h1 className="coinStatus" >Heads</h1> : <h1 className="coinStatus">Tails</h1>}
              </div>
              <button className="flip" onClick={clickHandler}>RANDOM</button>
            </div>
          </div>
        </div>


      </section>
    </>
  )
}

export default App
