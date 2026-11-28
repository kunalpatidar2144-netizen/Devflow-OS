import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import {
  LayoutDashboard,
  NotebookPen,
  Star,
  Archive,
  Bot,
  FileText,
  Brain,
  Calendar,
  Settings,
  LogOut,
  History as HistoryIcon,
  ClipboardCheck,
  ListTodo,
  Rocket,
} from "lucide-react";

function NavItem({ icon: Icon, label, active, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className="flex w-full items-center justify-center gap-3 rounded-xl px-2 py-2.5 text-left text-sm font-medium transition-all duration-200 md:justify-start md:px-3"
      style={
        danger
          ? { color: "#f87171" }
          : active
          ? {
              background: "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(139,92,246,0.15))",
              color: "white",
              borderLeft: "3px solid #6366f1",
              paddingLeft: "calc(0.75rem - 3px)",
            }
          : { color: "#94a3b8" }
      }
      onMouseEnter={(e) => {
        if (!active && !danger) {
          e.currentTarget.style.background = "rgba(255,255,255,0.06)";
          e.currentTarget.style.color = "white";
        }
        if (danger) {
          e.currentTarget.style.background = "rgba(239,68,68,0.12)";
          e.currentTarget.style.color = "#ef4444";
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = danger ? "#f87171" : "#94a3b8";
        }
      }}
    >
      <Icon size={18} className="shrink-0" />
      <span className="hidden md:inline">{label}</span>
    </button>
  );
}

function Sidebar({
  activeView,
  setActiveView,
  onOpenAI,
  onOpenSummary,
  onOpenQuiz,
  onOpenCalendar,
  onNavigateView,
  activeTool,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const onSettingsPage = location.pathname === "/settings";
  const workspaceViewActive = !activeTool;
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const closeActiveOverlay = () => {
    const hasOverlayHistoryEntry = Boolean(location.state?.devflowAIOverlay);
    onNavigateView?.();
    localStorage.removeItem("devflow-active-ai-tool");
    return hasOverlayHistoryEntry;
  };

  const chooseView = (view) => {
    const replace = closeActiveOverlay();
    if (onSettingsPage || !setActiveView) {
      navigate("/dashboard", { state: { view }, replace });
      return;
    }
    if (replace) {
      const remainingState = { ...location.state };
      delete remainingState.devflowAIOverlay;
      navigate(`${location.pathname}${location.search}${location.hash}`, {
        replace: true,
        state: Object.keys(remainingState).length ? remainingState : null,
      });
    }
    setActiveView(view);
  };

  const openDashboardTool = (tool, openHandler) => {
    if (openHandler) {
      openHandler();
      return;
    }

    const replace = closeActiveOverlay();
    localStorage.setItem("devflow-active-ai-tool", tool);
    navigate("/dashboard", { replace });
  };

  const openDashboardCalendar = () => {
    if (onOpenCalendar) {
      onOpenCalendar();
      return;
    }

    const replace = closeActiveOverlay();
    navigate("/dashboard", { replace });
  };

  const confirmLogout = () => {
    let summaryUserId = "guest";
    try {
      const user = JSON.parse(
        localStorage.getItem("user") ||
        sessionStorage.getItem("user") ||
        "null"
      );
      summaryUserId = user?._id || user?.id || user?.email || "guest";
    } catch (error) {
      console.warn("Could not identify the AI Summary draft during logout:", error);
    }

    localStorage.removeItem("devflow-active-ai-tool");
    localStorage.removeItem(`devflow-ai-summary-draft-v1:${summaryUserId}`);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("devflow-ai-brain-active-chat-v1");
    for (let index = sessionStorage.length - 1; index >= 0; index -= 1) {
      const key = sessionStorage.key(index);
      if (key && key.startsWith("devflow-ai-assistant-draft-v1:")) {
        sessionStorage.removeItem(key);
      }
    }
    toast.success("Logged out successfully");
    navigate("/", { replace: true });
  };

  return (
    <>
      <aside
        className="relative z-[270] flex h-screen w-16 shrink-0 flex-col overflow-y-auto overscroll-contain text-white sm:w-20 md:w-64 lg:w-72"
        style={{
          background: "linear-gradient(180deg, #0f172a 0%, #0f1629 100%)",
          borderRight: "1px solid rgba(99,102,241,0.12)",
        }}
      >
      {/* Logo */}
      <div className="shrink-0 px-1 pt-5 pb-4 sm:px-2 md:px-5 md:pt-6">
        <div className="flex items-center justify-center gap-3 md:justify-start">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 4px 12px rgba(99,102,241,0.4)" }}
          >
            <Rocket size={18} className="text-white" />
          </div>
          <div className="hidden md:block">
            <h1 className="text-base font-bold text-white leading-tight">DevFlow OS</h1>
            <p className="text-xs" style={{ color: "#6366f1" }}>AI Workspace</p>
          </div>
        </div>
        <div className="mt-5 h-px" style={{ background: "linear-gradient(90deg, rgba(99,102,241,0.3), transparent)" }} />
      </div>

      {/* Main Nav */}
      <div className="px-1 pb-2 sm:px-2 md:px-3">
        <p className="mb-2 hidden px-3 text-[10px] font-semibold uppercase tracking-widest md:block" style={{ color: "#475569" }}>Workspace</p>
        <div className="space-y-0.5">
          <NavItem icon={LayoutDashboard} label="Dashboard" active={workspaceViewActive && !onSettingsPage && activeView === "all"} onClick={() => chooseView("all")} />
          <NavItem icon={NotebookPen} label="My Notes" active={workspaceViewActive && !onSettingsPage && activeView === "notes"} onClick={() => chooseView("notes")} />
          <NavItem icon={Star} label="Favorites" active={workspaceViewActive && !onSettingsPage && activeView === "favorites"} onClick={() => chooseView("favorites")} />
          <NavItem icon={Archive} label="Archive" active={workspaceViewActive && !onSettingsPage && activeView === "archive"} onClick={() => chooseView("archive")} />
          <NavItem
            icon={HistoryIcon}
            label="History"
            active={workspaceViewActive && ((location.pathname === "/history" && !location.search) || activeView === "history")}
            onClick={() => { const replace = closeActiveOverlay(); navigate("/history", { replace }); }}
          />
          <NavItem
            icon={ClipboardCheck}
            label="Quiz Results"
            active={workspaceViewActive && location.pathname === "/history" && location.search.includes("type=quiz")}
            onClick={() => { const replace = closeActiveOverlay(); navigate("/history?type=quiz", { replace }); }}
          />
          <NavItem
            icon={ListTodo}
            label="Tasks & Focus"
            active={workspaceViewActive && (location.pathname === "/tasks" || activeView === "tasks")}
            onClick={() => { const replace = closeActiveOverlay(); navigate("/tasks", { replace }); }}
          />
        </div>
      </div>

      {/* AI Features */}
      <div className="mt-3 px-1 sm:px-2 md:px-3">
        <div className="mb-2 h-px" style={{ background: "rgba(255,255,255,0.05)" }} />
        <p className="mb-2 mt-3 hidden px-3 text-[10px] font-semibold uppercase tracking-widest md:block" style={{ color: "#475569" }}>AI Features</p>
        <div className="space-y-0.5">
          <NavItem icon={Bot} label="AI Assistant" active={activeTool === "assistant"} onClick={() => openDashboardTool("assistant", onOpenAI)} />
          <NavItem
            icon={Brain}
            label="AI Brain (RAG)"
            active={location.pathname === "/brain"}
            onClick={() => { const replace = closeActiveOverlay(); navigate("/brain", { replace }); }}
          />
          <NavItem icon={FileText} label="AI Summary" active={activeTool === "summary"} onClick={() => openDashboardTool("summary", onOpenSummary)} />
          <NavItem icon={Brain} label="AI Quiz" active={activeTool === "quiz"} onClick={() => openDashboardTool("quiz", onOpenQuiz)} />
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-auto shrink-0 px-1 pb-3 pt-3 sm:px-2 md:px-3 md:pb-5 md:pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="space-y-0.5">
          <NavItem icon={Calendar} label="Calendar" active={false} onClick={openDashboardCalendar} />
          <NavItem
            icon={Settings}
            label="Settings"
            active={onSettingsPage}
            onClick={() => { const replace = closeActiveOverlay(); navigate("/settings", { replace }); }}
          />
          <NavItem icon={LogOut} label="Logout" active={false} danger onClick={() => setShowLogoutConfirm(true)} />
        </div>
      </div>
      </aside>

      {showLogoutConfirm && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowLogoutConfirm(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-confirm-title"
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                <LogOut size={20} />
              </div>
              <div>
                <h2 id="logout-confirm-title" className="font-bold text-slate-900">Log out?</h2>
                <p className="mt-1 text-sm leading-5 text-slate-500">
                  Are you sure you want to log out of DevFlow OS?
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmLogout}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
