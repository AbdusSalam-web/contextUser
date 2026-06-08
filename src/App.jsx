import Login from "./components/Login";
import SingUp from "./components/SingUp";
import UserContextProvider from "./context/UserContextProvider";

const App = () => {
  return (
    <>
      <UserContextProvider>
        <Login />
        <SingUp />
      </UserContextProvider>
    </>
  );
};

export default App;
