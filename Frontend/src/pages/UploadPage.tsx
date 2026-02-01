import { useState } from 'react';
import { Icons } from '../components/Icons';

interface UploadPageProps {
    onSubmit: () => void;
}

export function UploadPage({ onSubmit }: UploadPageProps) {
    const [url, setUrl] = useState('');
    const [isDragOver, setIsDragOver] = useState(false);

    return (
        <div className="max-w-3xl mx-auto animate-slide-up">
            {/* Hero */}
            <div className="text-center py-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                    <span className="text-gradient">Summarize</span> Your Media
                </h1>
                <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">
                    Upload any video or audio file, or paste a URL. Our AI will transcribe and summarize the content for you.
                </p>
            </div>

            {/* Upload Zone */}
            <div
                className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200
          ${isDragOver
                        ? 'border-indigo-500 bg-gradient-glass'
                        : 'border-white/[0.06] bg-[#1a1a24] hover:border-indigo-500/50 hover:bg-gradient-glass'
                    }`}
                onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={() => setIsDragOver(false)}
            >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-primary rounded-2xl flex items-center justify-center text-3xl">
                    📁
                </div>
                <h3 className="text-xl font-semibold mb-2">Drag & drop your file here</h3>
                <p className="text-slate-400 mb-4">Supports MP3, MP4, WAV, MOV, and more</p>
                <button className="px-6 py-2.5 bg-[#1a1a24] border border-white/[0.06] rounded-xl font-medium text-sm hover:bg-[#22222e] hover:border-indigo-500/30 transition-all duration-200">
                    Browse Files
                </button>
                <input type="file" accept="audio/*,video/*" className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 my-8 text-slate-500 text-sm">
                <div className="flex-1 h-px bg-white/[0.06]" />
                <span>or paste a URL</span>
                <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            {/* URL Input */}
            <div className="flex gap-3">
                <input
                    type="url"
                    className="flex-1 px-5 py-3.5 bg-[#12121a] border border-white/[0.06] rounded-xl text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-150"
                    placeholder="https://youtube.com/watch?v=... or any video/audio URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />
                <button
                    className="flex items-center gap-2 px-8 py-3.5 bg-gradient-primary text-white font-semibold rounded-xl shadow-glow-strong hover:bg-gradient-hover hover:-translate-y-0.5 transition-all duration-200"
                    onClick={onSubmit}
                >
                    <Icons.Link /> Summarize
                </button>
            </div>
        </div>
    );
}
