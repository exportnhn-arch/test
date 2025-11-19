import { useState, createContext, useContext } from 'react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { InvoiceManagement } from './components/InvoiceManagement';
import { InventoryManagement } from './components/InventoryManagement';
import { PriceListManagement } from './components/PriceListManagement';
import { ReminderSystem } from './components/ReminderSystem';
import { ReportingSystem } from './components/ReportingSystem';
import { UserManagement } from './components/UserManagement';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { SettingsModule } from './components/SettingsModule';
import { CRMManagement } from './components/CRMManagement';

// Language and Auth Context
interface User {
  username: string;
  role: string;
  fullName: string;
}

interface AppContextType {
  language: 'fa' | 'en' | 'ar';
  setLanguage: (lang: 'fa' | 'en' | 'ar') => void;
  user: User | null;
  setUser: (user: User | null) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export default function App() {
  const [language, setLanguage] = useState<'fa' | 'en' | 'ar'>('fa');
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);

  const isRTL = language === 'fa' || language === 'ar';

  if (!user) {
    return (
      <AppContext.Provider value={{ language, setLanguage, user, setUser, currentPage, setCurrentPage, darkMode, setDarkMode }}>
        <div dir={isRTL ? 'rtl' : 'ltr'} lang={language} className="min-h-screen">
          <Login />
        </div>
      </AppContext.Provider>
    );
  }

  return (
    <AppContext.Provider value={{ language, setLanguage, user, setUser, currentPage, setCurrentPage, darkMode, setDarkMode }}>
      <div dir={isRTL ? 'rtl' : 'ltr'} lang={language} className={`min-h-screen ${darkMode ? 'dark bg-[#1a1a1a]' : 'bg-[#F5F5F5]'}`}>
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-y-auto p-4 md:p-6">
              {currentPage === 'dashboard' && <Dashboard />}
              {currentPage === 'invoices' && <InvoiceManagement />}
              {currentPage === 'inventory' && <InventoryManagement />}
              {currentPage === 'pricelist' && <PriceListManagement />}
              {currentPage === 'reminders' && <ReminderSystem />}
              {currentPage === 'reports' && <ReportingSystem />}
              {currentPage === 'users' && <UserManagement />}
              {currentPage === 'settings' && <SettingsModule />}
              {currentPage === 'crm' && <CRMManagement />}
            </main>
          </div>
        </div>
      </div>
    </AppContext.Provider>
  );
}