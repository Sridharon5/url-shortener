import Button from "../common/Button";

import {
  Link,
} from "react-router-dom";

import {
  useAuth,
} from "../../context/AuthContext";

function Navbar() {

  const {
    isAuthenticated,
    logout,
  } = useAuth();

  return (
    <nav className="h-16 bg-slate-900 text-white flex items-center justify-between px-10">

      {/* Logo */}
      <div>
        <h1 className="text-2xl font-bold">
          Shortly
        </h1>
      </div>

      {/* Navigation Links */}
      <div className="flex gap-8 text-lg">

        <Link
          to="/"
          className="hover:text-blue-400 transition"
        >
          Dashboard
        </Link>

        <Link
          to="/analytics"
          className="hover:text-blue-400 transition"
        >
          Analytics
        </Link>

        <Link
          to="/profile"
          className="hover:text-blue-400 transition"
        >
          Profile
        </Link>

      </div>

      {/* Auth Button */}
      <div>

        {
          isAuthenticated ? (

            <Button
              text="Logout"
              variant="danger"
              onClick={logout}
            />

          ) : (

            <Link to="/login">

              <Button
                text="Login"
                variant="primary"
              />

            </Link>

          )
        }

      </div>

    </nav>
  );
}

export default Navbar;