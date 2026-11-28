import { Pencil, Trash2, Star, Paperclip } from "lucide-react";

function NoteCard({
  id,
  title,
  description,
  category,
  date,
  isFavorite,
  onEdit,
  onDelete,
  onFavorite,
  onOpen,
  actionLoading,
  attachments = [],
}) {
  return (
    <div
      onClick={() => onOpen(id)}
      className="group relative rounded-2xl p-5 cursor-pointer transition-all duration-300"
      style={{
        background: "white",
        border: "1px solid rgba(226,232,240,0.7)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.04)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(99,102,241,0.12), 0 1px 4px rgba(0,0,0,0.06)";
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.borderColor = "rgba(99,102,241,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.04)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "rgba(226,232,240,0.7)";
      }}
    >
      {/* Favorite Indicator Bar */}
      {isFavorite && (
        <div
          className="absolute top-0 left-0 w-full h-0.5 rounded-t-2xl"
          style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
        />
      )}

      {/* Top Section */}
      <div className="flex justify-between items-start">
        <div className="flex-1 pr-3 min-w-0">
          <h2 className="text-base font-semibold text-slate-800 truncate leading-snug">
            {title}
          </h2>
          <p className="text-slate-500 mt-1.5 text-sm line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Action Icons */}
        <div
          className="flex gap-1 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Favorite */}
          <button
            onClick={() => onFavorite(id)}
            disabled={actionLoading}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            className="p-2 rounded-xl transition-all duration-200"
            style={{
              color: isFavorite ? "#f59e0b" : "#94a3b8",
              background: isFavorite ? "rgba(245,158,11,0.08)" : "transparent",
            }}
            onMouseEnter={(e) => { if (!isFavorite) { e.currentTarget.style.background = "rgba(245,158,11,0.08)"; e.currentTarget.style.color = "#f59e0b"; } }}
            onMouseLeave={(e) => { if (!isFavorite) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#94a3b8"; } }}
          >
            <Star
              size={16}
              fill={isFavorite ? "currentColor" : "none"}
            />
          </button>

          {/* Edit */}
          <button
            onClick={() => onEdit(id)}
            disabled={actionLoading}
            title="Edit Note"
            className="p-2 rounded-xl transition-all duration-200"
            style={{ color: "#64748b" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(99,102,241,0.08)"; e.currentTarget.style.color = "#6366f1"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#64748b"; }}
          >
            <Pencil size={16} />
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(id)}
            disabled={actionLoading}
            title="Delete Note"
            className="p-2 rounded-xl transition-all duration-200"
            style={{ color: "#94a3b8" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(239,68,68,0.08)"; e.currentTarget.style.color = "#ef4444"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#94a3b8"; }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Loading Line */}
      {actionLoading && (
        <div
          className="mt-4 h-0.5 w-full rounded-full overflow-hidden"
          style={{ background: "rgba(99,102,241,0.1)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="h-full w-1/2 rounded-full animate-note-progress" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }} />
        </div>
      )}

      {/* Bottom Section */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full"
            style={{ background: "rgba(99,102,241,0.08)", color: "#6366f1" }}
          >
            {category}
          </span>
          {attachments.length > 0 && (
            <span
              className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: "rgba(99,102,241,0.06)", color: "#8b5cf6" }}
            >
              <Paperclip size={11} />
              {attachments.length} {attachments.length === 1 ? "file" : "files"}
            </span>
          )}
        </div>
        <span className="text-xs text-slate-400">{date}</span>
      </div>
    </div>
  );
}

export default NoteCard;
