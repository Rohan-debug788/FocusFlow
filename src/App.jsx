import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Layout } from './components/Layout';
import { FocusTimer } from './features/FocusTimer';
import { TaskBoardPage } from './features/TaskBoard';
import { AmbientPlayer } from './features/AmbientPlayer';
import { Analytics } from './features/Analytics';
import { SettingsPage } from './features/Settings';
import { TimerProvider } from './context/TimerContext';
import { AudioProvider } from './context/AudioContext';

function AppContent() {
  const [activeTab, setActiveTab] = useState('focus');

  const renderContent = () => {
    switch (activeTab) {
      case 'focus':
        return <FocusTimer />;
      case 'tasks':
        return <TaskBoardPage />;
      case 'ambient':
        return <AmbientPlayer />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <FocusTimer />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="h-full"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

import { SettingsProvider } from './context/SettingsContext';

function App() {
  return (
    <SettingsProvider>
      <TimerProvider>
        <AudioProvider>
          <AppContent />
        </AudioProvider>
      </TimerProvider>
    </SettingsProvider>
  );
}

export default App;
