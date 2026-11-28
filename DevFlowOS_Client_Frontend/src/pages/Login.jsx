
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Rocket, Zap, ShieldCheck, Brain } from "lucide-react";
import Input from "../components/Input";
import { loginUser } from "../services/authService";
import { toast } from "sonner";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const clearActiveChatDrafts = () => {
    sessionStorage.removeItem("devflow-ai-brain-active-chat-v1");
    const prefix = "devflow-ai-assistant-draft-v1:";
    for (let index = sessionStorage.length - 1; index >= 0; index--) {
      const key = sessionStorage.key(index);
      if (key?.startsWith(prefix)) {
        sessionStorage.removeItem(key);
      }
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = formData.email.trim();
    const password = formData.password;

    if (!email || !password.trim()) {
      toast.warning("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser({ email, password });
      const token = response?.data?.token;
      const user = response?.data?.user;

      if (!token) {
        toast.error("Login failed", {
          description: "Authentication token was not received.",
        });
        return;
      }

      if (rememberMe) {
        localStorage.setItem("token", token);
        if (user) localStorage.setItem("user", JSON.stringify(user));
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
      } else {
        sessionStorage.setItem("token", token);
        if (user) sessionStorage.setItem("user", JSON.stringify(user));
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }

      clearActiveChatDrafts();
      window.dispatchEvent(
        new CustomEvent("devflow:new-login", {
          detail: { userId: user?._id || user?.id || null },
        })
      );

      toast.success("Login Successful", {
        description: "Welcome back to DevFlow OS 🚀",
      });

      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error("Login Failed", {
        description:
          error.response?.data?.message || "Invalid Email or Password",
      });
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Brain, label: "AI Brain (RAG)", desc: "Smart answers from your notes" },
    { icon: Zap, label: "AI Assistant", desc: "Instant help, anytime" },
    { icon: ShieldCheck, label: "Secure & Private", desc: "Your data stays yours" },
  ];

  return (
    <div className="min-h-screen flex" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #0f172a 100%)" }}>

      {/* LEFT PANEL — Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-start px-16 relative overflow-hidden">
        {/* Background Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute bottom-20 right-10 w-56 h-56 rounded-full opacity-15" style={{ background: "radial-gradient(circle, #a855f7, transparent)" }} />

        <div className="relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
              <Rocket size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">DevFlow OS</h1>
              <p className="text-xs text-indigo-300 mt-0.5">AI Productivity Workspace</p>
            </div>
          </div>

          <h2 className="text-5xl font-bold text-white leading-tight mb-4">
            Build. Organize.<br />
            <span style={{ background: "linear-gradient(135deg, #818cf8, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Innovate.</span>
          </h2>
          <p className="text-slate-400 text-lg mb-12 leading-relaxed max-w-md">
            Your AI-powered second brain. Take notes, manage tasks, and get intelligent insights — all in one place.
          </p>

          <div className="space-y-5">
            {features.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)" }}>
                  <Icon size={18} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{label}</p>
                  <p className="text-slate-400 text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL — Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
              <Rocket size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white">DevFlow OS</span>
          </div>

          {/* Card */}
          <div className="rounded-2xl p-8" style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
              <p className="text-slate-400 text-sm">Sign in to your account to continue</p>
            </div>

            <form onSubmit={handleLogin} autoComplete="on" className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="username"
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "white",
                  }}
                  onFocus={(e) => { e.target.style.borderColor = "#6366f1"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.15)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                    className="w-full px-4 py-3 pr-12 rounded-xl text-sm outline-none transition"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "white",
                    }}
                    onFocus={(e) => { e.target.style.borderColor = "#6366f1"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.15)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; e.target.style.boxShadow = "none"; }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={rememberMe}
                  onClick={() => setRememberMe(!rememberMe)}
                  className="w-5 h-5 rounded flex items-center justify-center transition shrink-0"
                  style={{
                    background: rememberMe ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "rgba(255,255,255,0.08)",
                    border: rememberMe ? "none" : "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  {rememberMe && (
                    <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                      <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
                <span className="text-sm text-slate-300">Remember me for 7 days</span>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white font-semibold text-sm transition"
                style={{
                  background: loading ? "rgba(99,102,241,0.5)" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  boxShadow: loading ? "none" : "0 4px 14px rgba(99,102,241,0.4)",
                  cursor: loading ? "not-allowed" : "pointer",
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in…
                  </span>
                ) : (
                  "Sign in"
                )}
              </button>
            </form>

            <p className="text-center text-sm text-slate-400 mt-6">
              Don't have an account?{" "}
              <Link to="/signup" className="text-indigo-400 font-semibold hover:text-indigo-300 transition">
                Create one for free
              </Link>
            </p>
          </div>

          <p className="text-center text-xs text-slate-600 mt-6">
            © 2024 DevFlow OS · Build • Organize • Innovate
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
