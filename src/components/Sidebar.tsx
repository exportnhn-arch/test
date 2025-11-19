import { useApp } from '../App';
import { translations } from './translations';
import { LayoutDashboard, FileText, Package, ListChecks, Bell, BarChart3, Users, Menu, X, Settings as SettingsIcon, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

const menuItems = [
  { id: 'dashboard', icon: LayoutDashboard, labelKey: 'dashboard' as const },
  { id: 'invoices', icon: FileText, labelKey: 'invoices' as const },
  { id: 'inventory', icon: Package, labelKey: 'inventory' as const },
  { id: 'pricelist', icon: ListChecks, labelKey: 'pricelist' as const },
  { id: 'crm', icon: UserCheck, labelKey: 'crm' as const },
  { id: 'reminders', icon: Bell, labelKey: 'reminders' as const },
  { id: 'reports', icon: BarChart3, labelKey: 'reports' as const },
  { id: 'users', icon: Users, labelKey: 'users' as const },
  { id: 'settings', icon: SettingsIcon, labelKey: 'settings' as const },
];

export function Sidebar() {
  const { language, currentPage, setCurrentPage, user } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';

  const handleNavigation = (pageId: string) => {
    // Role-based access control
    if (user?.role === 'salesExpert' && (pageId === 'inventory' || pageId === 'reports')) {
      return; // Sales experts cannot access inventory or analytics
    }
    if (user?.role !== 'admin' && pageId === 'users') {
      return; // Only admin can access user management
    }
    
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
  };

  const canAccess = (pageId: string) => {
    if (user?.role === 'salesExpert' && (pageId === 'inventory' || pageId === 'reports')) {
      return false;
    }
    if (user?.role !== 'admin' && pageId === 'users') {
      return false;
    }
    return true;
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#6A5ACD] rounded-lg flex items-center justify-center">
            <span className="text-white">KB</span>
          </div>
          <div>
            <h2 className="text-[#222]">Kebritchi</h2>
            <p className="text-xs text-gray-500">Trading Co.</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          const hasAccess = canAccess(item.id);
          
          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              disabled={!hasAccess}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-[#6A5ACD] text-white'
                  : hasAccess
                  ? 'text-gray-700 hover:bg-gray-100'
                  : 'text-gray-400 cursor-not-allowed opacity-50'
              } ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              <Icon className="w-5 h-5" />
              <span>{t[item.labelKey]}</span>
            </button>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200">
        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className="w-10 h-10 bg-[#2C9AFF] rounded-full flex items-center justify-center text-white">
            {user?.fullName?.charAt(0) || 'M'}
          </div>
          <div className="flex-1">
            <p className="text-sm text-[#222]">{user?.fullName}</p>
            <p className="text-xs text-gray-500">{t[user?.role as keyof typeof t] || user?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden fixed top-4 left-4 z-50"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-white border-r border-gray-200">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <aside className="lg:hidden fixed top-0 left-0 w-64 h-full bg-white z-50 shadow-xl">
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  );
}