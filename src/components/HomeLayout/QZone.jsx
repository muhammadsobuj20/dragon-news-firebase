import React from 'react';
import swimmingImg from "../../assets/swimming.png"
import classImg from "../../assets/class.png"
import playImg from "../../assets/playground.png"
const QZone = () => {
  return (
    <div className='bg-base-200 p-4'>
       <h2 className="font-bold">Q Zone</h2>
       <div className="flex flex-col my-3">
        <img src={swimmingImg} alt="swimming" />
        <img src={classImg} alt="class" />
        <img src={playImg} alt="playGround" />
       </div>
    </div>
  );
};

export default QZone;