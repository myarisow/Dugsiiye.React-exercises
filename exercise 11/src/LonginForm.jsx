import { useState } from "react";

const LonginForm = () => {

    const [ username, setUsername ] = useState ("");
    const [ password, setPassword ] = useState ("");
    const [ isLoggedIn, setIsLoggedIn ] = useState (false);

const handlLogin = (e)  => {
    e.preventDefault();

    if (username.trim() != "" && password.trim () !== "") {
        setIsLoggedIn(true)
    };
};

const handlLogout = () => {

    setIsLoggedIn(false);
    setUsername("");
    setPassword("");

};

  return (
    <div>
      {isLoggedIn ? (
        <div>
          <h2>Welcome, {username}!</h2>
          <button onClick={handlLogout}>Logout</button>
        </div>
      ) : (
        <form onSubmit={handlLogin}>
          <h2>Login Form</h2>

          <div>
            <label>Username: </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label>Password: </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );



};

export default LonginForm;
