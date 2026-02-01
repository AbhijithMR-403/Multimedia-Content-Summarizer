import { Icons } from './Icons';

// Navigation items
const navItems = [
    { id: 'home', label: 'Dashboard', icon: Icons.Home },
    { id: 'upload', label: 'New Summary', icon: Icons.Upload },
    { id: 'history', label: 'History', icon: Icons.History },
    { id: 'settings', label: 'Settings', icon: Icons.Settings },
];

interface SidebarProps {
    currentPage: string;
    onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
    return (
        <aside className="fixed top-0 left-0 w-70 h-screen bg-[#12121a] border-r border-white/[0.06] flex flex-col z-50">
            {/* Header */}
            <div className="p-6 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-xl">
                        🎬
                    </div>
                    <span className="text-lg font-bold">MediaSum</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 overflow-y-auto">
                <div className="mb-6">
                    <div className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 px-3">
                        Menu
                    </div>
                    {navItems.map((item) => (
                        <div
                            key={item.id}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-150 mb-1
                ${currentPage === item.id
                                    ? 'bg-gradient-glass text-indigo-400 border border-indigo-500/30'
                                    : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
                                }`}
                            onClick={() => onNavigate(item.id)}
                        >
                            <span className={currentPage === item.id ? 'opacity-100' : 'opacity-70'}>
                                <item.icon />
                            </span>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-white/[0.06]">
                <button
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-primary text-white font-semibold rounded-xl shadow-glow-strong hover:bg-gradient-hover hover:-translate-y-0.5 transition-all duration-200"
                    onClick={() => onNavigate('upload')}
                >
                    <Icons.Plus /> New Summary
                </button>
            </div>
        </aside>
    );
}
