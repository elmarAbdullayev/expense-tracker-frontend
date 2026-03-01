import { useState } from "react";
import type { UserCreate } from "../types";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { userRegister } from "../store/slices/authSlice";

function Register() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [form, setForm] = useState({
    username: "",
    email: "",
    confirmEmail: "",
    password: "",
    confirmPassword: "",
  });

  const [localError, setLocalError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = (): boolean => {
    if (form.email !== form.confirmEmail) {
      setLocalError("Emails do not match.");
      return false;
    }

    if (form.password !== form.confirmPassword) {
      setLocalError("Passwords do not match.");
      return false;
    }

    setLocalError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    const newUser: UserCreate = {
      username: form.username,
      email: form.email,
      password: form.password,
    };

    try {
      await dispatch(userRegister(newUser)).unwrap();
      navigate("/");
    } catch {
      
    }
  };

  return (
    <form
      className="d-flex flex-column justify-content-center align-items-center gap-3 vh-100"
      onSubmit={handleSubmit}
    >
      <div className="d-flex flex-column gap-2">

        <input
          name="username"
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="confirmEmail"
          type="email"
          placeholder="Confirm Email"
          value={form.confirmEmail}
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
      </div>

      {localError && <div className="text-danger">{localError}</div>}
      {error && <div className="text-danger">{error}</div>}

      <div className="d-flex gap-3">
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        <button type="button" onClick={() => navigate("/")}>
          Login
        </button>
      </div>
    </form>
  );
}

export default Register;