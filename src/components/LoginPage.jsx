import React from "react";

const LoginPage = () => {
  return (
    <div className="bg-white p-4 rounded w-85">
      <form className="flex flex-col gap-5">
        <h1 className="text-center text-2xl font-semibold">Login</h1>
        <div className="flex flex-col gap-2">
          <span>Email ID</span>
          <input className="border border-gray-200 p-2 rounded " type="text" />
        </div>

        <div className="flex flex-col gap-2">
          <span>Password</span>
          <input
            className="border border-gray-200 p-2 rounded "
            type="password"
          />
        </div>

        <button className="bg-blue-500 p-2 text-lg text-white font-semibold rounded cursor-pointer">
          Login
        </button>
        <p className="text-sm font-semibold text-center">
          Didn't have an account?{" "}
          <span className="text-blue-500 cursor-pointer">Register here</span>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
