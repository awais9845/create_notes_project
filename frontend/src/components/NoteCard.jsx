import { Edit2, Trash2, Calendar, FileText } from 'lucide-react';

export default function NoteCard({ note, onEdit, onDelete }) {
  // Format date if exists
  const formattedDate = new Date(note.createdAt || Date.now()).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="group relative bg-slate-800/40 border border-slate-700/50 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1">
      <div className="absolute top-4 right-4 flex opacity-0 group-hover:opacity-100 transition-opacity duration-200 gap-2">
        <button 
          onClick={() => onEdit(note)}
          className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors"
          title="Edit note"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button 
          onClick={() => onDelete(note._id)}
          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
          title="Delete note"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-start gap-3 mb-4">
        <div className="mt-1 bg-gradient-to-br from-blue-500 to-purple-500 p-2 rounded-lg shadow-inner">
          <FileText className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
            {note.title}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
            <Calendar className="w-3 h-3" />
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>

      <p className="text-slate-300 leading-relaxed line-clamp-4 text-sm mt-4">
        {note.description}
      </p>
      
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/5 rounded-2xl pointer-events-none transition-colors"></div>
    </div>
  );
}
