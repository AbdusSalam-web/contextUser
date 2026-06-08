import { useContext, useEffect } from "react";
import UserContext from "../context/UserContext";

const Login = () => {
  const { login } = useContext(UserContext);
  useEffect(() => {
    console.log(login);
  }, [login]);
  return (
    <>
      <p>Log in</p>
      {login && <p> Welcome to the site: {login.name} </p>}
    </>
  );
};

export default Login;
