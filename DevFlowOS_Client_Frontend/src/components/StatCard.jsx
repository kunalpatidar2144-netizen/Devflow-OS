function StatCard({ title, value, color, icon: Icon, gradient }) {
  return (
    <div
      className="workspace-surface workspace-surface-interactive relative cursor-default overflow-hidden p-5 sm:p-6"
      style={{
        background: gradient || "white",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.05)",
        border: "1px solid rgba(226,232,240,0.6)",
      }}
    >
      {/* Shimmer on hover */}
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)",
        }}
      />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium mb-1" style={{ color: gradient ? "rgba(255,255,255,0.75)" : "#64748b" }}>
            {title}
          </p>
          <h2
            className={`text-3xl font-bold tracking-tight sm:text-4xl ${gradient ? "text-white" : (color || "text-slate-900")}`}
          >
            {value}
          </h2>
        </div>
        {Icon && (
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{
              background: gradient ? "rgba(255,255,255,0.15)" : "rgba(99,102,241,0.08)",
              color: gradient ? "white" : "#6366f1",
            }}
          >
            <Icon size={20} />
          </div>
        )}
      </div>
    </div>
  );
}

export default StatCard;
