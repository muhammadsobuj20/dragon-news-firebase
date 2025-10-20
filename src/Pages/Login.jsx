import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Login = () => {
  const [error,setError]=useState("")
  const { signInUser, setUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate=useNavigate()

  // console.log(location);
  const handleLogin = (e) => {
    e.preventDefault();
    // console.log(e.target);
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    // console.log(email, password);
    signInUser(email, password)
      .then((result) => {
        setUser(result);
        navigate(`${location.state?location.state:"/"}`)
        toast.success("LogIn Successfully!");
      })
      .catch((err) => {
        setError(error)
        toast.error(err.message);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 py-4 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className="font-semibold text-center">Login Your Account</h2>
        <div className="card-body">
          <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                name="email"
                placeholder="Email"
                required
              />
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                name="password"
                placeholder="Password"
                 required
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-primary mt-4">
                Login
              </button>
            </fieldset>
          </form>
          <p className="text-center font-semibold">
            Don't Have an Account Please ?{" "}
            <Link
              className="text-blue-500 hover:text-blue-800"
              to="/auth/register"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
