import { useContext } from "react";
import { Link } from "react-router";
import { UserContext } from "../Contexts/UserContext";

const NavBar = () => {
  const { user, setUser } = useContext(UserContext);

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <nav>
      {user ? (
        <>
          <li>Welcome, {user.username}</li>
          <button onClick={signOut}>Sign Out</button>
        </>
      ) : (
        <button>
          <Link to="/sign-up">Sign Up</Link>
        </button>
      )}

      <button>
        <Link to="/home">Home</Link>
      </button>
    </nav>
  );
};

export default NavBar;
