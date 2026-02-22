import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import UserDetail from './pages/UserDetail';
import { useViewedProfiles } from './hooks/useViewedProfiles';

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { viewedProfiles, isViewed, markAsViewed, removeViewed, clearAll } =
    useViewedProfiles();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface-900 flex flex-col">
        <Navbar
          viewedCount={viewedProfiles.length}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          isSidebarOpen={sidebarOpen}
        />

        {/* Main layout: content + sidebar */}
        <div className="flex flex-1 relative">
          {/* Page content — shifts left when sidebar is open on large screens */}
          <main
            className={`flex-1 flex flex-col transition-all duration-300 ${
              sidebarOpen ? 'lg:mr-80' : ''
            }`}
          >
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    isViewed={isViewed}
                    onMarkViewed={markAsViewed}
                  />
                }
              />
              <Route
                path="/user/:id"
                element={
                  <UserDetail
                    isViewed={isViewed}
                    onMarkViewed={markAsViewed}
                  />
                }
              />
            </Routes>
          </main>

          {/* Sidebar */}
          <Sidebar
            isOpen={sidebarOpen}
            viewedProfiles={viewedProfiles}
            onClose={() => setSidebarOpen(false)}
            onRemove={removeViewed}
            onClearAll={clearAll}
          />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
