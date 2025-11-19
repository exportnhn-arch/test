import { useState } from 'react';
import { useApp } from '../App';
import { translations } from './translations';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { LogIn, Globe } from 'lucide-react';

const roles = [
  { key: 'admin', role: 'admin' },
  { key: 'ceo', role: 'ceo' },
  { key: 'salesManager', role: 'salesManager' },
  { key: 'marketingManager', role: 'marketingManager' },
  { key: 'foreignSales', role: 'foreignSales' },
  { key: 'salesExpert', role: 'salesExpert' },
  { key: 'inventoryManager', role: 'inventoryManager' },
  { key: 'accountant', role: 'accountant' },
  { key: 'secretary', role: 'secretary' },
];

export function Login() {
  const { language, setLanguage, setUser } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const t = translations[language];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple authentication logic
    if (username === 'meysam' && password === 'meisam3d@Y') {
      setUser({
        username: 'meysam',
        role: 'admin',
        fullName: 'میثم کبریچی',
      });
    } else {
      setError('نام کاربری یا رمز عبور اشتباه است');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Brand */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#6A5ACD] to-[#2C9AFF] p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              <span className="text-[#6A5ACD]">KB</span>
            </div>
            <div>
              <h1 className="text-white">Kebritchi Trading Co.</h1>
              <p className="text-white/80 text-sm">شرکت تجاری کبریچی</p>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <h2 className="text-white text-3xl mb-4">
            {language === 'fa' && 'سیستم مدیریت فاکتور و موجودی'}
            {language === 'en' && 'Invoice & Inventory Management System'}
            {language === 'ar' && 'نظام إدارة الفواتير والمخزون'}
          </h2>
          <p className="text-white/90">
            {language === 'fa' && 'مدیریت هوشمند فاکتورهای پیش‌فرم، انبار و یادآوری‌های خودکار'}
            {language === 'en' && 'Smart proforma invoice management, inventory tracking and automated reminders'}
            {language === 'ar' && 'إدارة ذكية للفواتير الأولية وتتبع المخزون والتذكيرات الآلية'}
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-12 h-12 bg-[#6A5ACD] rounded-lg flex items-center justify-center">
              <span className="text-white">KB</span>
            </div>
            <div>
              <h1 className="text-[#222]">Kebritchi Trading Co.</h1>
            </div>
          </div>

          {/* Language Switcher */}
          <div className="flex justify-end mb-6">
            <Select value={language} onValueChange={(val: 'fa' | 'en' | 'ar') => setLanguage(val)}>
              <SelectTrigger className="w-[140px]">
                <Globe className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fa">فارسی</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ar">العربية</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="mb-8">
            <h2 className="text-[#222] text-2xl mb-2">{t.welcomeBack}</h2>
            <p className="text-gray-600">{language === 'fa' ? 'لطفاً وارد حساب کاربری خود شوید' : language === 'ar' ? 'يرجى تسجيل الدخول إلى حسابك' : 'Please login to your account'}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <Label htmlFor="username">{t.username}</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={language === 'fa' ? 'meysam' : 'meysam'}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="password">{t.password}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={language === 'fa' ? 'meisam3d@Y' : 'meisam3d@Y'}
                className="mt-2"
              />
            </div>

            {error && (
              <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-gray-600">
                  {language === 'fa' ? 'مرا به خاطر بسپار' : language === 'ar' ? 'تذكرني' : 'Remember me'}
                </span>
              </label>
              <a href="#" className="text-[#6A5ACD] hover:text-[#2C9AFF]">
                {t.forgotPassword}
              </a>
            </div>

            <Button type="submit" className="w-full bg-[#6A5ACD] hover:bg-[#5a4abd]">
              <LogIn className="w-4 h-4 mr-2" />
              {t.login}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}