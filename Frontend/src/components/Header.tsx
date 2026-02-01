import { Icons } from './Icons';

interface HeaderProps {
    title: string;
}

export function Header({ title }: HeaderProps) {
    return (
        <header className="sticky top-0 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/[0.06] px-8 py-4 flex items-center justify-between z-40">
            <h1 className="text-xl font-semibold">{title}</h1>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-[#1a1a24] border border-white/[0.06] rounded-full min-w-[280px]">
                    <Icons.Search />
                    <input
                        type="text"
                        placeholder="Search summaries..."
                        className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-slate-500"
                    />
                </div>
                <div className="w-9 h-9 bg-gradient-primary rounded-full flex items-center justify-center font-semibold text-sm cursor-pointer hover:scale-105 hover:shadow-glow transition-all duration-150">
                    A
                </div>
            </div>
        </header>
    );
}
