import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Register = () => {
  const [nameError, setNameError] = useState("");
  const { createUser, setUser, updatedUser } = useContext(AuthContext);

const navigate=useNavigate()

  const handleRegister = (e) => {
    e.preventDefault();
    // console.log(e.target);
    const form = e.target;
    const name = form.name.value;
    if (name.length < 6) {
      setNameError("Name should be more then 6 character");
      return;
    } else {
      setNameError("");
    }
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    // console.log(name, photo, email, password);
    createUser(email, password)
      .then((result) => {
        const user=result.user
        // console.log(result.user);
        updatedUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({...user,displayName: name, photoURL: photo});
            navigate("/")
          })
          .catch((error) => {
            console.log(error);
            setUser(user)
          });
        toast.success("User created successfully!");
      })
      .catch((err) => {
        console.log(err.message);
        toast.error(err.message);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 py-4 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className="font-semibold text-center">Register Your Account</h2>
        <div className="card-body">
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              {/* name input  */}
              <label className="label">Name</label>
              <input
                type="text"
                className="input"
                name="name"
                placeholder="Your Name"
                required
              />
              {nameError && <p className="text-red-800">{nameError}</p>}

              {/* Photo url  */}
              <label className="label">Photo URL</label>
              <input
                type="url"
                className="input"
                name="photo"
                placeholder="Photo URL"
                required
              />

              {/* email  */}
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                name="email"
                placeholder="Email"
                required
              />

              {/* password */}
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                name="password"
                placeholder="Password"
                required
              />

              <button type="submit" className="btn btn-primary mt-4">
                Register
              </button>
            </fieldset>
          </form>
          <p className="text-center font-semibold">
            AllReady Have an Account Please ?{" "}
            <Link
              className="text-blue-500 hover:text-blue-800"
              to="/auth/login"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
