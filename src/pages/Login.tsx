import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { userLogin } from "../store/slices/authSlice";
import type { UserLogin } from "../types/user";
import { useAppDispatch, useAppSelector } from "../store/hooks";

function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [form, setForm] = useState<UserLogin>({
    email: "",
    password: "",
  });

  const [localError, setLocalError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    if (localError) setLocalError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const result = await dispatch(userLogin(form)).unwrap();
      localStorage.setItem("token", result.access_token);
      navigate("/dashboard");
    } catch {
      setLocalError("Email or password is incorrect.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <form
        onSubmit={handleSubmit}
        className="border p-5 rounded bg-white d-flex flex-column gap-3"
        
      >
        <div className="d-flex flex-column gap-2">

          <label htmlFor="email">Email</label>
          <input
            name="email"
            type="email"
            id="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            name="password"
            type="password"
            id="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            autoComplete="false"
            required
          />
        </div>

        {(localError || error) && (
          <div className="text-danger text-center">
            {localError || error}
          </div>
        )}

        <div className="d-flex gap-3">

          <button
            type="submit"
            disabled={loading}
            className="btn btn-success w-100"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <button
            type="button"
            className="btn btn-secondary w-100"
            onClick={() => navigate("/register")}
          >
            Register
          </button>

        </div>
      </form>
    </div>
  );
}

export default Login;