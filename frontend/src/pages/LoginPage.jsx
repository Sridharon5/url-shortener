import { useState } from "react";

import { useNavigate } from "react-router-dom";

import Button from "../components/common/Button";

import {
  useAuth,
} from "../context/AuthContext";

function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const { login } = useAuth();

  const handleLogin = () => {

    if (!email || !password) {
      return;
    }

    login();

    navigate("/");

  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow">

        <h1 className="text-3xl font-bold text-center mb-8">
          Login
        </h1>

        <div className="space-y-5">

          {/* Email Input */}
          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Password Input */}
          <div>

            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Login Button */}
          <Button
            text="Login"
            onClick={handleLogin}
          />

        </div>

      </div>

    </div>
  );
}

export default LoginPage;