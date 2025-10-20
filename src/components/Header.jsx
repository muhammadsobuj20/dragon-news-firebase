import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";
const Header = () => {
  return (
    <div className="flex gap-3 justify-center items-center flex-col">
      <img src={logo} alt="Logo" />
      <p className="text-accent">Journalism Without Fear or Favour</p>
      <p className="text-accent">{format(new Date(), "EEEE , MMMM dd , yyyy")}</p>
    </div>
  );
};

export default Header;
