import { HistoryCard, type HistoryItem } from '../components/HistoryCard';

// Mock history data
export const mockHistory: HistoryItem[] = [
    {
        id: '1',
        title: 'Product Demo Video',
        type: 'video',
        status: 'completed',
        duration: '12:34',
        createdAt: '2 hours ago',
        preview: 'This video demonstrates the key features of our new product including the dashboard analytics, user management system, and integration capabilities...',
    },
    {
        id: '2',
        title: 'Interview Podcast Episode',
        type: 'audio',
        status: 'completed',
        duration: '45:20',
        createdAt: '5 hours ago',
        preview: 'In this episode, we discuss the future of AI in healthcare with Dr. Sarah Chen, exploring breakthrough technologies and ethical considerations...',
    },
    {
        id: '3',
        title: 'Team Meeting Recording',
        type: 'audio',
        status: 'processing',
        duration: '32:15',
        createdAt: '1 day ago',
        preview: 'Processing...',
    },
    {
        id: '4',
        title: 'Tutorial: Getting Started',
        type: 'video',
        status: 'completed',
        duration: '8:45',
        createdAt: '2 days ago',
        preview: 'A comprehensive guide covering installation, configuration, and basic usage. Learn how to set up your environment and start building...',
    },
];

interface HistoryPageProps {
    onSelect: (id: string) => void;
}

export function HistoryPage({ onSelect }: HistoryPageProps) {
    return (
        <div className="mt-12 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Recent Summaries</h2>
                <button className="px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-white/[0.03] rounded-lg transition-all duration-150">
                    View All
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockHistory.map((item) => (
                    <HistoryCard key={item.id} item={item} onClick={() => onSelect(item.id)} />
                ))}
            </div>
        </div>
    );
}
