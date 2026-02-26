import React, { useState } from "react";
import login from "../../assets/login.jpg";
import { FcGoogle } from "react-icons/fc";

const Signup = () => {
  const [isSignup, setIsSignup] = useState(true);

  return (
    <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden">
      <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-50 p-4">
        <div className="bg-white border border-gray-300 rounded-xl shadow-lg p-6 md:p-8 w-full max-w-md min-h-[520px]">
          <div className="flex justify-center gap-10 mb-6">
            <button
              onClick={() => setIsSignup(true)}
              className={`text-lg transition ${
                isSignup
                  ? "text-purple-500 border-b-4 border-purple-400"
                  : "text-gray-500"
              }`}
            >
              Signup
            </button>
            <button
              onClick={() => setIsSignup(false)}
              className={`text-lg transition ${
                !isSignup
                  ? "text-purple-500 border-b-4 border-purple-400"
                  : "text-gray-500"
              }`}
            >
              Signin
            </button>
          </div>

          <div className="w-full">
            {isSignup ? (
              <>
                <label className="block mb-2 font-medium">Name</label>
                <input
                  type="text"
                  className="border w-full p-2 rounded-md mb-4 focus:ring-2 focus:ring-purple-400"
                />

                <label className="block mb-2 font-medium">Email</label>
                <input
                  type="email"
                  className="border w-full p-2 rounded-md mb-4 focus:ring-2 focus:ring-purple-400"
                />

                <label className="block mb-2 font-medium">Password</label>
                <input
                  type="password"
                  className="border w-full p-2 rounded-md mb-6 focus:ring-2 focus:ring-purple-400"
                />

                <button className="w-full bg-purple-500 text-white p-2 rounded-md hover:bg-purple-600 transition mb-4">
                  Signup
                </button>
              </>
            ) : (
              <>
                <label className="block mb-2 font-medium">Email</label>
                <input
                  type="email"
                  className="border w-full p-2 rounded-md mb-4 focus:ring-2 focus:ring-purple-400"
                />

                <label className="block mb-2 font-medium">Password</label>
                <input
                  type="password"
                  className="border w-full p-2 rounded-md mb-6 focus:ring-2 focus:ring-purple-400"
                />

                <button className="w-full bg-purple-500 text-white p-2 rounded-md hover:bg-purple-600 transition mb-4">
                  Signin
                </button>
              </>
            )}

            <div className="flex items-center gap-3 my-4">
              <hr className="flex-1 border-gray-300" />
              <span className="text-gray-500 text-sm">OR</span>
              <hr className="flex-1 border-gray-300" />
            </div>

            <button className="w-full flex items-center justify-center gap-3 border border-gray-300 p-2 rounded-md hover:bg-gray-100 transition">
              <FcGoogle size={22} />
              Continue with Google
            </button>
          </div>
        </div>
      </div>

      <div className="hidden md:block md:w-1/2">
        <img
          src={login}
          alt="login"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Signup;