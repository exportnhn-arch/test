import { useState } from 'react';
import { useApp } from '../App';
import { translations } from './translations';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Users, Plus, Edit, Trash2, Shield, Search } from 'lucide-react';

const mockUsers = [
  { id: 1, username: 'meysam', fullName: 'میثم کبریچی', role: 'admin', email: 'meysam@kebritchi.com', active: true },
  { id: 2, username: 'ahmad', fullName: 'احمد رضایی', role: 'salesManager', email: 'ahmad@kebritchi.com', active: true },
  { id: 3, username: 'sara', fullName: 'سارا احمدی', role: 'salesExpert', email: 'sara@kebritchi.com', active: true },
  { id: 4, username: 'ali', fullName: 'علی محمدی', role: 'inventoryManager', email: 'ali@kebritchi.com', active: true },
  { id: 5, username: 'maryam', fullName: 'مریم حسینی', role: 'accountant', email: 'maryam@kebritchi.com', active: false },
];

const permissions = {
  admin: ['dashboard', 'invoices', 'inventory', 'pricelist', 'reminders', 'reports', 'users'],
  ceo: ['dashboard', 'invoices', 'inventory', 'pricelist', 'reminders', 'reports'],
  salesManager: ['dashboard', 'invoices', 'pricelist', 'reminders', 'reports'],
  marketingManager: ['dashboard', 'invoices', 'pricelist', 'reminders', 'reports'],
  foreignSales: ['dashboard', 'invoices', 'pricelist', 'reminders'],
  salesExpert: ['dashboard', 'invoices', 'pricelist'],
  inventoryManager: ['dashboard', 'inventory', 'reports'],
  accountant: ['dashboard', 'invoices', 'reports'],
  secretary: ['dashboard', 'invoices', 'pricelist'],
};

const rolesList = [
  { key: 'admin', label: 'admin' },
  { key: 'ceo', label: 'ceo' },
  { key: 'salesManager', label: 'salesManager' },
  { key: 'marketingManager', label: 'marketingManager' },
  { key: 'foreignSales', label: 'foreignSales' },
  { key: 'salesExpert', label: 'salesExpert' },
  { key: 'inventoryManager', label: 'inventoryManager' },
  { key: 'accountant', label: 'accountant' },
  { key: 'secretary', label: 'secretary' },
];

export function UserManagement() {
  const { language, user: currentUser } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [viewPermissions, setViewPermissions] = useState<any>(null);
  
  const [newUser, setNewUser] = useState({
    username: '',
    fullName: '',
    email: '',
    password: '',
    role: 'salesExpert',
  });

  // Only admin can access this page
  if (currentUser?.role !== 'admin') {
    return (
      <Card>
        <CardContent className="pt-6 text-center">
          <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">
            {language === 'fa' 
              ? 'دسترسی محدود: فقط مدیر سیستم می‌تواند به این بخش دسترسی داشته باشد.'
              : language === 'ar'
              ? 'وصول محدود: يمكن للمسؤول فقط الوصول إلى هذا القسم.'
              : 'Access Restricted: Only system administrator can access this section.'}
          </p>
        </CardContent>
      </Card>
    );
  }

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const getRoleBadgeColor = (role: string) => {
    const colors: { [key: string]: string } = {
      admin: 'bg-purple-500 hover:bg-purple-600',
      ceo: 'bg-blue-600 hover:bg-blue-700',
      salesManager: 'bg-green-500 hover:bg-green-600',
      marketingManager: 'bg-pink-500 hover:bg-pink-600',
      foreignSales: 'bg-indigo-500 hover:bg-indigo-600',
      salesExpert: 'bg-teal-500 hover:bg-teal-600',
      inventoryManager: 'bg-orange-500 hover:bg-orange-600',
      accountant: 'bg-yellow-600 hover:bg-yellow-700',
      secretary: 'bg-gray-500 hover:bg-gray-600',
    };
    return colors[role] || 'bg-gray-500';
  };

  return (
    <div className="space-y-6">
      <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
        <div>
          <h2 className="text-2xl text-[#222]">{t.users}</h2>
          <p className="text-gray-600 mt-1">
            {language === 'fa' ? 'مدیریت کاربران و دسترسی‌ها' : language === 'ar' ? 'إدارة المستخدمين والصلاحيات' : 'Manage users and permissions'}
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#6A5ACD] hover:bg-[#5a4abd] gap-2">
              <Plus className="w-4 h-4" />
              {t.addUser}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{t.addUser}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>{t.username}</Label>
                  <Input 
                    value={newUser.username}
                    onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                    placeholder="username"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>{language === 'fa' ? 'نام کامل' : language === 'ar' ? 'الاسم الكامل' : 'Full Name'}</Label>
                  <Input 
                    value={newUser.fullName}
                    onChange={(e) => setNewUser({...newUser, fullName: e.target.value})}
                    placeholder={language === 'fa' ? 'نام و نام خانوادگی' : language === 'ar' ? 'الاسم الكامل' : 'Full name'}
                    className="mt-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>{language === 'fa' ? 'ایمیل' : language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</Label>
                  <Input 
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    placeholder="email@example.com"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>{t.password}</Label>
                  <Input 
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                    placeholder="••••••••"
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label>{t.role}</Label>
                <Select value={newUser.role} onValueChange={(val) => setNewUser({...newUser, role: val})}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {rolesList.map(role => (
                      <SelectItem key={role.key} value={role.key}>
                        {t[role.label as keyof typeof t]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-[#F5F5F5] p-4 rounded-lg">
                <h4 className="text-sm mb-3">
                  {language === 'fa' ? 'دسترسی‌های این نقش:' : language === 'ar' ? 'صلاحيات هذا الدور:' : 'Role Permissions:'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {permissions[newUser.role as keyof typeof permissions]?.map(perm => (
                    <Badge key={perm} variant="outline">
                      {t[perm as keyof typeof t]}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button className="flex-1 bg-[#6A5ACD] hover:bg-[#5a4abd]">
                  {t.save}
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => setIsAddDialogOpen(false)}>
                  {t.cancel}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <div className="relative">
            <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.search}
              className={isRTL ? 'pr-10' : 'pl-10'}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.username}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'نام کامل' : language === 'ar' ? 'الاسم الكامل' : 'Full Name'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'ایمیل' : language === 'ar' ? 'البريد' : 'Email'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.role}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'وضعیت' : language === 'ar' ? 'الحالة' : 'Status'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <span className="font-mono text-sm">{user.username}</span>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>{user.fullName}</TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <span className="text-sm text-gray-600">{user.email}</span>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <Badge className={`${getRoleBadgeColor(user.role)} text-white`}>
                        {t[user.role as keyof typeof t]}
                      </Badge>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <Badge variant={user.active ? 'default' : 'secondary'} className={user.active ? 'bg-green-500' : ''}>
                        {user.active 
                          ? (language === 'fa' ? 'فعال' : language === 'ar' ? 'نشط' : 'Active')
                          : (language === 'fa' ? 'غیرفعال' : language === 'ar' ? 'غير نشط' : 'Inactive')}
                      </Badge>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => setViewPermissions(user)}
                        >
                          <Shield className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Role-Based Access Control Info */}
      <Card className="bg-gradient-to-br from-[#6A5ACD]/10 to-[#2C9AFF]/10 border-[#6A5ACD]/20">
        <CardContent className="pt-6">
          <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Shield className="w-8 h-8 text-[#6A5ACD] flex-shrink-0" />
            <div className={isRTL ? 'text-right' : ''}>
              <h3 className="text-[#222] mb-2">
                {language === 'fa' ? 'کنترل دسترسی مبتنی بر نقش (RBAC)' : language === 'ar' ? 'التحكم في الوصول المستند إلى الأدوار' : 'Role-Based Access Control (RBAC)'}
              </h3>
              <p className="text-sm text-gray-700 mb-3">
                {language === 'fa' 
                  ? 'سطح دسترسی هر کاربر بر اساس نقش تعریف‌شده برای او تعیین می‌شود. به عنوان مثال، کارشناسان فروش به موجودی و گزارشات دسترسی ندارند.'
                  : language === 'ar'
                  ? 'يتم تحديد مستوى وصول كل مستخدم بناءً على الدور المحدد له. على سبيل المثال، لا يمكن لخبراء المبيعات الوصول إلى المخزون والتقارير.'
                  : 'Each user\'s access level is determined by their assigned role. For example, Sales Experts cannot access inventory and analytics.'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="text-sm">
                  <span className="text-gray-600">Admin:</span> {language === 'fa' ? 'دسترسی کامل' : language === 'ar' ? 'وصول كامل' : 'Full Access'}
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">Sales Expert:</span> {language === 'fa' ? 'محدود به فاکتور و قیمت' : language === 'ar' ? 'محدود بالفواتير والأسعار' : 'Limited to invoices & prices'}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* View Permissions Dialog */}
      <Dialog open={!!viewPermissions} onOpenChange={() => setViewPermissions(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {language === 'fa' ? 'دسترسی‌های کاربر' : language === 'ar' ? 'صلاحيات المستخدم' : 'User Permissions'}
            </DialogTitle>
          </DialogHeader>
          {viewPermissions && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-[#6A5ACD] rounded-full flex items-center justify-center text-white text-xl">
                  {viewPermissions.fullName?.charAt(0)}
                </div>
                <div>
                  <p className="text-[#222]">{viewPermissions.fullName}</p>
                  <Badge className={`${getRoleBadgeColor(viewPermissions.role)} text-white mt-1`}>
                    {t[viewPermissions.role as keyof typeof t]}
                  </Badge>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm mb-3">
                  {language === 'fa' ? 'دسترسی به بخش‌ها:' : language === 'ar' ? 'الوصول إلى الأقسام:' : 'Section Access:'}
                </h4>
                <div className="space-y-2">
                  {['dashboard', 'invoices', 'inventory', 'pricelist', 'reminders', 'reports', 'users'].map(section => {
                    const hasAccess = permissions[viewPermissions.role as keyof typeof permissions]?.includes(section);
                    return (
                      <div key={section} className={`flex items-center justify-between p-3 rounded-lg ${hasAccess ? 'bg-green-50' : 'bg-red-50'}`}>
                        <span>{t[section as keyof typeof t]}</span>
                        <Badge variant={hasAccess ? 'default' : 'secondary'} className={hasAccess ? 'bg-green-500' : 'bg-red-500'}>
                          {hasAccess 
                            ? (language === 'fa' ? 'دارد' : language === 'ar' ? 'نعم' : 'Yes')
                            : (language === 'fa' ? 'ندارد' : language === 'ar' ? 'لا' : 'No')}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
