import { useState } from "react";

import { useNavigate }
from "react-router-dom";

import Button from
"../components/common/Button";

import {
  registerUser,
} from "../services/authService";

function RegisterPage() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const navigate = useNavigate();

  const handleRegister =
    async () => {

      try {

        await registerUser(
          email,
          password
        );

        alert(
          "Registration successful"
        );

        navigate("/login");

      } catch (error) {

        console.log(error);

        alert(
          "Registration failed"
        );

      }
    };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow">

        <h1 className="text-3xl font-bold text-center mb-8">
          Register
        </h1>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
          />

          <Button
            text="Register"
            onClick={handleRegister}
          />

        </div>

      </div>

    </div>
  );
}

export default RegisterPage;