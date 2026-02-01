import { useState } from 'react';
import { Icons } from '../components/Icons';
import { Badge } from '../components/Badge';
import { mockHistory } from './HistoryPage';

interface DetailPageProps {
    id: string;
    onBack: () => void;
}

export function DetailPage({ id, onBack }: DetailPageProps) {
    const [activeTab, setActiveTab] = useState('summary');
    const item = mockHistory.find((h) => h.id === id);

    if (!item) return null;

    return (
        <div className="max-w-4xl mx-auto animate-slide-up">
            {/* Header */}
            <div className="mb-8">
                <button
                    className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-indigo-400 mb-4 transition-colors duration-150"
                    onClick={onBack}
                >
                    <Icons.ArrowLeft /> Back to History
                </button>
                <h1 className="text-3xl font-bold mb-3">{item.title}</h1>
                <div className="flex items-center flex-wrap gap-4 text-sm text-slate-500">
                    <Badge status={item.status} />
                    <span className="flex items-center gap-1"><Icons.Clock /> Duration: {item.duration}</span>
                    <span className="flex items-center gap-1"><Icons.FileText /> Created: {item.createdAt}</span>
                </div>
            </div>

            {/* Content Card */}
            <div className="bg-[#1a1a24] border border-white/[0.06] rounded-2xl overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-white/[0.06]">
                    {['summary', 'transcript', 'insights'].map((tab) => (
                        <button
                            key={tab}
                            className={`flex-1 py-4 text-center font-medium capitalize transition-all duration-150 border-b-2
                ${activeTab === tab
                                    ? 'text-indigo-400 border-indigo-400'
                                    : 'text-slate-400 border-transparent hover:text-white hover:bg-white/[0.03]'
                                }`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab === 'insights' ? 'Key Insights' : tab}
                        </button>
                    ))}
                </div>

                {/* Body */}
                <div className="p-8">
                    {activeTab === 'summary' && (
                        <div className="text-slate-300 leading-relaxed">
                            <p className="mb-6">{item.preview}</p>
                            <h3 className="text-lg font-semibold text-white mb-3 mt-8">Key Points</h3>
                            <ul className="space-y-2 mb-6">
                                {['Introduction to the main topic and context setting',
                                    'Deep dive into technical implementation details',
                                    'Discussion of best practices and recommendations',
                                    'Future roadmap and upcoming features'].map((point, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="text-indigo-400 font-bold">•</span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                            </ul>
                            <h3 className="text-lg font-semibold text-white mb-3 mt-8">Conclusion</h3>
                            <p>
                                The content provides valuable insights into the subject matter, offering both theoretical knowledge and practical applications that can be immediately applied.
                            </p>
                        </div>
                    )}
                    {activeTab === 'transcript' && (
                        <p className="text-slate-400">Full transcript would appear here, with timestamps and speaker labels for easy navigation through the content.</p>
                    )}
                    {activeTab === 'insights' && (
                        <div className="text-slate-300">
                            <h3 className="text-lg font-semibold text-white mb-4">Extracted Insights</h3>
                            <ul className="space-y-2">
                                {['Key insight #1 from the content analysis',
                                    'Key insight #2 with supporting context',
                                    'Key insight #3 for actionable takeaways'].map((insight, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="text-indigo-400 font-bold">•</span>
                                            <span>{insight}</span>
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
