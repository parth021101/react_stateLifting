import React, { useState } from "react";

const RegisterPage = ({ setUser}) => {
  const [formData, setFormData] = useState({
    fullName: "",
    emailId: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser((prev) => [...prev, formData]);
    setFormData({
      fullName: "",
      emailId: "",
      imageUrl: "",
    });
  };

  return (
    <div className="bg-white p-4 rounded w-85">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <h1 className="text-center text-2xl font-semibold">Register</h1>
        <div className="flex flex-col gap-2">
          <span>Full Name</span>
          <input
            required
            value={formData.fullName}
            name="fullName"
            onChange={handleChange}
            className="border border-gray-200 p-2 rounded "
            type="text"
          />
        </div>
        <div className="flex flex-col gap-2">
          <span>Email ID</span>
          <input
            required
            value={formData.emailId}
            name="emailId"
            onChange={handleChange}
            className="border border-gray-200 p-2 rounded "
            type="text"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span>Image URL</span>
          <input
            required
            value={formData.imageUrl}
            name="imageUrl"
            onChange={handleChange}
            className="border border-gray-200 p-2 rounded "
            type="url"
          />
        </div>

        <button className="bg-blue-500 p-2 text-lg text-white font-semibold rounded cursor-pointer">
          Register
        </button>
        <p className="text-sm font-semibold text-center">
          Already have an account?{" "}
          <span className="text-blue-500 cursor-pointer">
            Login here
          </span>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
