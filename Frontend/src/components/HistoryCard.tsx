import { Icons } from './Icons';
import { Badge } from './Badge';

export interface HistoryItem {
    id: string;
    title: string;
    type: string;
    status: string;
    duration: string;
    createdAt: string;
    preview: string;
}

interface HistoryCardProps {
    item: HistoryItem;
    onClick: () => void;
}

export function HistoryCard({ item, onClick }: HistoryCardProps) {
    return (
        <div
            className="bg-[#1a1a24] border border-white/[0.06] rounded-2xl p-6 cursor-pointer transition-all duration-200 hover:bg-[#22222e] hover:border-indigo-500/30 hover:shadow-glow hover:-translate-y-1"
            onClick={onClick}
        >
            <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-gradient-glass border border-indigo-500/30 rounded-xl flex items-center justify-center">
                    {item.type === 'video' ? <Icons.Video /> : <Icons.Audio />}
                </div>
                <Badge status={item.status} />
            </div>
            <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
            <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                <span className="flex items-center gap-1"><Icons.Clock /> {item.duration}</span>
                <span className="flex items-center gap-1"><Icons.FileText /> {item.createdAt}</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">{item.preview}</p>
        </div>
    );
}
