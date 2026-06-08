import { useContext, useState } from "react";
import UserContext from "../context/UserContext";

const SingUp = () => {
  const { setlogin } = useContext(UserContext);
  const [user, setuser] = useState({
    name: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setuser({ ...user, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
      setlogin(user);
      setuser({ name: "", password: "" });
  };
  return (
    <>
      <h1>Sign Up</h1>
      <form action="" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">User Name:</label>
          <input
            type="text"
            name="name"
            placeholder="User name..."
            value={user.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="password">User Password:</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="User password..."
            value={user.password}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default SingUp;
