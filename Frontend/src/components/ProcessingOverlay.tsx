interface ProcessingOverlayProps {
    progress: number;
}

export function ProcessingOverlay({ progress }: ProcessingOverlayProps) {
    return (
        <div className="fixed inset-0 bg-[#0a0a0f]/90 backdrop-blur-sm flex items-center justify-center z-[1000]">
            <div className="text-center p-12">
                <div className="w-16 h-16 border-3 border-white/[0.06] border-t-indigo-500 rounded-full animate-spin mx-auto mb-6" />
                <h3 className="text-xl font-semibold mb-2">Processing Your Media</h3>
                <p className="text-slate-400 mb-6">Transcribing and generating summary...</p>
                <div className="w-full max-w-xs h-1.5 bg-[#1a1a24] rounded-full mx-auto overflow-hidden">
                    <div
                        className="h-full bg-gradient-primary rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <span className="text-slate-500 text-sm mt-4 block">{progress}% complete</span>
            </div>
        </div>
    );
}
