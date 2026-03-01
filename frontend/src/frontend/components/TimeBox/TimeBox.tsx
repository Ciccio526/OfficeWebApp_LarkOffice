import styles from "./TimeBox.module.css"
import timeboxBackground from "../../../../asset/timeboxBackground.png";
import React, { useState, useEffect } from "react";

const DigitalClock: React.FC = () => {
  const [time, setTime] = useState<Date>(new Date());

  useEffect((): () => void => {
  
  const intervalId = window.setInterval((): void => {
  setTime(new Date());
    }, 1000);


    return (): void => {
      clearInterval(intervalId);
    };
  }, []);

  const formatTime = (): string => {
    let hours: number = time.getHours();
    const minutes: number = time.getMinutes();
    const seconds: number = time.getSeconds();
    const meridiem: string = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`;
  };

  const padZero = (num: number): string => {
    return (num < 10 ? "0" : "") + num;
  };

  return (
    formatTime()
  );
};

export default DigitalClock;


export function TimeBox() {

    return (
        <div  style={{ position: "absolute", bottom: 0, left: 0}}>
            <img src={timeboxBackground} style={{ float: "left" }}/>
            <p style={{ position: "absolute", bottom: 50, left: 200, fontFamily: "Jellee" }}>test</p>
        </div>
    )
}
