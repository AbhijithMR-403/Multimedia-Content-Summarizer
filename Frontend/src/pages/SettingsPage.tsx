import { Icons } from '../components/Icons';

export function SettingsPage() {
    return (
        <div className="text-center py-16 text-slate-500">
            <div className="w-20 h-20 mx-auto mb-6 bg-[#1a1a24] rounded-2xl flex items-center justify-center opacity-50">
                <Icons.Settings />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Settings</h3>
            <p>Settings page coming soon...</p>
        </div>
    );
}
