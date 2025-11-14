import { useState } from "react";
import "./Toggle.css";

export const ToggleSwitch = () => {
  let [check, setCheck] = useState(false);
  const [val, setVal] = useState(15);

  const slide = () => {
    setCheck(() => {
      if (check == true) {
        setVal(15);
        return false;
      } else {
        setVal(130);
        return true;
      }
    });
  };

  return (
    <>
      <div className="box_1" style={{backgroundColor : check? "#4caf5088" : "#ff4a4a"}}>
        <div
          style={{ marginLeft: val, transition: "0.3s" }}
          className={`circle ${check ? "on" : "off"}`}
          onClick={slide}
        >
          <span className="text">{check ? "ON" : "OFF"}</span>
        </div>
      </div>
    </>
  );
};
