import styles from "./css/App.module.css";
import { useEffect, useState } from "react";
import coinstyles from "./css/CoinConverter.module.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [coins, setCoins] = useState([]);
  const [amount, setAmount] = useState(0);
  const [selected, setSelected] = useState("");

  const onChange = (event) => {
    setAmount(event.target.value);
  };
  const onSelect = (event) => {
    reset();
    setSelected(event.target.value);
    console.log(event.target.value);
  };
  // const selectedCoin = coins.find((coin) => coin.id === selected)
  const reset = () => {
    setAmount(0);
  };

  const selectedCoin = coins.find((coin) => coin.id === selected);

  // run once
  useEffect(() => {
    fetch("https://api.coinpaprika.com/v1/tickers")
      .then((response) => response.json())
      .then((json) => {
        setCoins(json);
        setLoading(false);
      });
  }, []);

  // amount / coin.quotes.USD.price = 살 수 있는 코인
  return (
    <>
      <div className={`${styles.font} ${styles.centeralign} `}>
        <h1>₿ The Coins Converter ₿</h1>
        {loading ? <strong>Loading...</strong> : null}
        <div className={coinstyles.selectContainer}>
          <select
            onChange={onSelect}
            value={selected}
            className={` ${coinstyles.selectBox}`}
          >
            <option value="" disabled>
              Choose coin...
            </option>
            {coins.map((coin) => (
              <option key={coin.id} value={coin.id}>
                {coin.name} ({coin.symbol}) : {coin.quotes.USD.price}{" "}
                USD
              </option>
            ))}
          </select>
        </div>
        <div className={coinstyles.converterbox}>
          <div>
            <input
              type="text"
              value={amount}
              placeholder="$"
              onChange={onChange}
              className={coinstyles.input}
            />{" "}
            <span className={coinstyles.usdfont}>USD</span>
          </div>
          <h1 className={coinstyles.centerEmoji}>👇</h1>
          {selectedCoin ? (
            <div className={coinstyles.resultWrapper}>
              <h3 key={selectedCoin.id} className={coinstyles.resultText}>{amount / selectedCoin.quotes.USD.price} </h3>
              <h3 style={{
                marginLeft: "5px",
              }}>{selectedCoin.symbol}</h3>
            </div >
          ) : (
            <h3>Please select a coin above.</h3>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
