import React, { useState } from "react";
import RegisterPage from "./components/RegisterPage";
import UserCard from "./components/UserCard";

const App = () => {
  const [user, setUser] = useState([]);
  return (
    <div className="bg-gray-300 p-4 min-h-screen h-full flex flex-col gap-3">
      <RegisterPage setUser={setUser} />
      <div className="flex gap-4 flex-wrap">
        {user.map((userData,index) => (
          <UserCard userData={userData} key={index} />
        ))}
      </div>
    </div>
  );
};

export default App;
