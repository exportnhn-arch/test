import { useApp } from '../App';
import { translations } from './translations';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { LogOut, Globe, Settings, User, Moon, Sun } from 'lucide-react';

export function Header() {
  const { language, setLanguage, setUser, user, darkMode, setDarkMode } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-4">
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <h1 className="text-xl text-[#222]">
            {language === 'fa' && 'شرکت تجاری کبریچی'}
            {language === 'en' && 'Kebritchi Trading Co.'}
            {language === 'ar' && 'شركة كبريتشي التجارية'}
          </h1>
        </div>

        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {/* Dark Mode Toggle */}
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <Sun className="w-5 h-5 text-gray-600" /> : <Moon className="w-5 h-5 text-gray-600" />}
          </Button>

          {/* Language Switcher */}
          <Select value={language} onValueChange={(val: 'fa' | 'en' | 'ar') => setLanguage(val)}>
            <SelectTrigger className="w-[130px]">
              <Globe className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fa">فارسی</SelectItem>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="ar">العربية</SelectItem>
            </SelectContent>
          </Select>

          {/* Settings Button */}
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5 text-gray-600" />
          </Button>

          {/* Logout Button */}
          <Button variant="ghost" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            <span className="hidden md:inline">{t.logout}</span>
          </Button>
        </div>
      </div>
    </header>
  );
}