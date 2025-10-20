import React, { use } from "react";
import { Link, NavLink } from "react-router";

import userIcon from "../assets/user.png";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logout } = use(AuthContext);

  const handleLogout = () => {
    logout()
      .then(() => {
        // console.log(result.user);
        toast.success("Logout successfully!");
      })
      .catch((err) => {
        console.log(err.message);
        toast.err(err.message);
      });
  };
  return (
    <div className="flex justify-between items-center">
      <div className="">{user && user.email}</div>
      {/* Navigation Links */}
      <div className="nav flex gap-6 text-accent">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "font-bold text-primary" : ""
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "font-bold text-primary" : ""
          }
        >
          About
        </NavLink>
        <NavLink
          to="/career"
          className={({ isActive }) =>
            isActive ? "font-bold text-primary" : ""
          }
        >
          Career
        </NavLink>
      </div>
      <div className="flex gap-5">
        <img
          className="w-12 rounded-full"
          src={user?.photoURL || userIcon}
          alt=""
        />

        {user ? (
          <button
            onClick={handleLogout}
            className="btn btn-primary px-10 text-xl"
          >
            Logout
          </button>
        ) : (
          <Link to="/auth/login" className="btn btn-primary px-10 text-xl">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
