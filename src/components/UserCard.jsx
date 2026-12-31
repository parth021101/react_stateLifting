import React from "react";

const UserCard = ({ userData }) => {
  console.log(userData);
  return (
    <div className="bg-white p-4 w-70 flex flex-col gap-3 rounded">
      <div>
        <img
          className="w-full rounded"
          src={userData.imageUrl}
          alt={userData.fullName}
        />
      </div>
      <div>
        <h1 className="text-xl font-semibold">{userData.fullName}</h1>
        <h3 className="text-lg font-semibold">{userData.emailId}</h3>
      </div>
      <div className="flex items-center justify-center gap-4">
        <button className="px-4 py-1 bg-blue-600 rounded text-white font-semibold">
          Edit
        </button>
        <button className="px-4 py-1 bg-red-500 rounded text-white font-semibold">
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;
