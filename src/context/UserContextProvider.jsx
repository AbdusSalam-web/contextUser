import { useState } from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({ children }) => {
  const [login, setlogin] = useState(null);
  return (
    <>
      <UserContext.Provider value={{ login, setlogin }}>
        {children}
      </UserContext.Provider>
    </>
  );
};

export default UserContextProvider;
