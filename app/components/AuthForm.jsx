"use client";

import { useState } from "react";
import Input from "./ui/Input";
import Button from "./ui/Button";
import AuthToggle from "./ui/AuthToggle";

export default function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const isEmailValid = email.includes("@");
  const isPasswordValid = password.length >= 6;
  const doPasswordsMatch = password === confirmPassword;

  const isFormInvalid = isSignUp
    ? !username || !isEmailValid || !isPasswordValid || !doPasswordsMatch
    : !isEmailValid || !isPasswordValid;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isFormInvalid) return;

    console.log({
      email,
      password,
      username,
    });
  };

  return (
    <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg">
      <h1 className="text-2xl font-bold text-center mb-1">Hi welcome</h1>
      <p className="text-center text-gray-500 mb-6">
        {isSignUp ? "Create your account" : "Sign in to account"}
      </p>

      <AuthToggle isSignUp={isSignUp} setIsSignUp={setIsSignUp} />

      <form className="space-y-4" onSubmit={handleSubmit}>
        {isSignUp && (
          <Input
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        )}

        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {isSignUp && (
          <Input
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        )}

        <Button type="submit" disabled={isFormInvalid}>
          {isSignUp ? "Create account" : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
