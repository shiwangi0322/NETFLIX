import React, { useState } from 'react';
import Header from './Header';
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/userSlice";

const API_END_POINT = "http://localhost:5000/api/v1/user";

const Login = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
// const isLoading = useSelector(store => store.user.isLoading);
  // Login and Signup toggle
  const loginHandler = () => {
    setIsLogin(!isLogin);
  };

  // Form Submit Handler
  const getInputData = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      if (isLogin) {
        // Login
        const user = { email, password };

        const res = await axios.post(
          `${API_END_POINT}/login`,
          user,
          {
            headers: {
              "Content-Type": "application/json"
            },
            withCredentials: true
          }
        );

        if (res.data.success) {
          toast.success(res.data.message);
          dispatch(setUser(res.data.user));
          navigate("/browse");
        }

      } else {
        // Register
        const user = { fullName, email, password };

        const res = await axios.post(
          `${API_END_POINT}/register`,
          user,
          {
            headers: {
              "Content-Type": "application/json"
            }
          }
        );

        if (res.data.success) {
          toast.success(res.data.message);
          setIsLogin(true);
        }
      }

      setFullName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong!"
      );

      console.log(error);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />

      {/* Background Image */}
      <div className='absolute top-0 left-0 w-full h-screen -z-10'>
        <img
          className='w-full h-full object-cover'
          src="https://wallpapers.com/images/hd/netflix-background-gs7hjuwvv2g0e9fj.jpg"
          alt="netflixbg"
        />
      </div>

      {/* Login Form */}
      <form
        onSubmit={getInputData}
        className='flex flex-col w-3/12 my-36 left-0 right-0 items-center justify-center mx-auto absolute rounded-md bg-black opacity-70 p-12'
      >
        <h1 className='text-white text-center text-3xl mb-5 font-medium'>
          {isLogin ? "Login" : "Signup"}
        </h1>

        <div className='flex flex-col'>

          {!isLogin && (
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              type='text'
              placeholder='Fullname'
              required
              className='outline-none p-3 my-2 rounded-sm bg-gray-800 text-white'
            />
          )}

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type='email'
            placeholder='Email'
            required
            className='outline-none p-3 my-2 rounded-sm bg-gray-800 text-white'
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type='password'
            placeholder='Password'
            required
            className='outline-none p-3 my-2 rounded-sm bg-gray-800 text-white'
          />

          <button
            type='submit'
            disabled={loading}
            className='bg-red-600 mt-6 p-3 text-white rounded-sm font-medium disabled:opacity-50'
          >
            {loading
              ? "Loading..."
              : isLogin
                ? "Login"
                : "Signup"}
          </button>

          <p className='text-white mt-4'>
            {isLogin ? "New to Netflix?" : "Already have an account?"}

            <span
              className='text-blue-500 cursor-pointer font-medium ml-2'
              onClick={loginHandler}
            >
              {isLogin ? "Signup" : "Login"}
            </span>
          </p>

        </div>
      </form>
    </div>
  );
};

export default Login;