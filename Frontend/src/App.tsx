import { useState } from 'react';
import './index.css';

// Components
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ProcessingOverlay } from './components/ProcessingOverlay';

// Pages
import { UploadPage } from './pages/UploadPage';
import { HistoryPage } from './pages/HistoryPage';
import { DetailPage } from './pages/DetailPage';
import { SettingsPage } from './pages/SettingsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedItem(null);
  };

  const handleUploadSubmit = () => {
    setIsProcessing(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleProcessingComplete = () => {
    setIsProcessing(false);
    setProgress(0);
    setCurrentPage('history');
  };

  // Auto-complete processing
  if (isProcessing && progress >= 100) {
    setTimeout(handleProcessingComplete, 500);
  }

  const getPageTitle = () => {
    switch (currentPage) {
      case 'home': return 'Dashboard';
      case 'upload': return 'New Summary';
      case 'history': return 'History';
      case 'settings': return 'Settings';
      default: return 'MediaSum';
    }
  };

  const renderPage = () => {
    if (selectedItem) {
      return <DetailPage id={selectedItem} onBack={() => setSelectedItem(null)} />;
    }

    switch (currentPage) {
      case 'home':
        return (
          <>
            <UploadPage onSubmit={handleUploadSubmit} />
            <HistoryPage onSelect={(id) => setSelectedItem(id)} />
          </>
        );
      case 'upload':
        return <UploadPage onSubmit={handleUploadSubmit} />;
      case 'history':
        return <HistoryPage onSelect={(id) => setSelectedItem(id)} />;
      case 'settings':
        return <SettingsPage />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="ml-70 flex-1 flex flex-col">
        <Header title={getPageTitle()} />
        <div className="flex-1 p-8">
          {renderPage()}
        </div>
      </main>

      {isProcessing && (
        <ProcessingOverlay progress={progress} />
      )}
    </div>
  );
}

export default App;
