import { useState } from 'react';
import { useApp } from '../App';
import { translations } from './translations';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { FileText, Send, Calendar as CalendarIcon, Filter, Download, Mail, MessageSquare, TrendingUp } from 'lucide-react';

const salesByUserData = [
  { name: 'میثم کبریچی', value: 45, color: '#6A5ACD' },
  { name: 'احمد رضایی', value: 32, color: '#2C9AFF' },
  { name: 'سارا احمدی', value: 28, color: '#10b981' },
  { name: 'علی محمدی', value: 19, color: '#f59e0b' },
];

const salesByRegionData = [
  { region: 'تهران', sales: 125 },
  { region: 'دبی', sales: 89 },
  { region: 'استانبول', sales: 45 },
  { region: 'مشهد', sales: 67 },
];

const monthlySalesData = [
  { month: 'دی', sales: 12500000, target: 10000000 },
  { month: 'بهمن', sales: 15200000, target: 12000000 },
  { month: 'اسفند', sales: 11800000, target: 11000000 },
  { month: 'فروردین', sales: 18900000, target: 15000000 },
  { month: 'اردیبهشت', sales: 16700000, target: 14000000 },
  { month: 'خرداد', sales: 21300000, target: 18000000 },
];

const inventoryAgeData = [
  { category: 'تازه (0-30 روز)', value: 65, color: '#10b981' },
  { category: 'متوسط (31-90 روز)', value: 25, color: '#f59e0b' },
  { category: 'کند (90+ روز)', value: 10, color: '#ef4444' },
];

export function ReportingSystem() {
  const { language, user } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';
  
  const [reportType, setReportType] = useState('sales');
  const [dateRange, setDateRange] = useState('monthly');
  const [selectedUser, setSelectedUser] = useState('all');
  const [date, setDate] = useState<Date | undefined>(new Date());

  const handleGenerateReport = () => {
    alert(language === 'fa' 
      ? 'گزارش در حال تولید...' 
      : language === 'ar'
      ? 'جاري إنشاء التقرير...'
      : 'Generating report...');
  };

  const handleSendReport = () => {
    alert(language === 'fa' 
      ? 'گزارش از طریق واتساپ و ایمیل ارسال شد' 
      : language === 'ar'
      ? 'تم إرسال التقرير عبر واتساب والبريد الإلكتروني'
      : 'Report sent via WhatsApp and email');
  };

  return (
    <div className="space-y-6">
      <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
        <div>
          <h2 className="text-2xl text-[#222]">{t.reports}</h2>
          <p className="text-gray-600 mt-1">
            {language === 'fa' ? 'گزارش‌های فروش و موجودی' : language === 'ar' ? 'تقارير المبيعات والمخزون' : 'Sales and inventory reports'}
          </p>
        </div>
        <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Button variant="outline" className="gap-2" onClick={handleSendReport}>
            <Send className="w-4 h-4" />
            {t.sendReport}
          </Button>
          <Button className="bg-[#6A5ACD] hover:bg-[#5a4abd] gap-2" onClick={handleGenerateReport}>
            <Download className="w-4 h-4" />
            {t.generateReport}
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            {language === 'fa' ? 'فیلترها' : language === 'ar' ? 'التصفية' : 'Filters'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label>{language === 'fa' ? 'نوع گزارش' : language === 'ar' ? 'نوع التقرير' : 'Report Type'}</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sales">{t.monthlySales}</SelectItem>
                  <SelectItem value="inventory">{t.weeklyInventory}</SelectItem>
                  <SelectItem value="combined">{language === 'fa' ? 'ترکیبی' : language === 'ar' ? 'مجمع' : 'Combined'}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>{language === 'fa' ? 'بازه زمانی' : language === 'ar' ? 'الفترة الزمنية' : 'Date Range'}</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">{language === 'fa' ? 'هفتگی' : language === 'ar' ? 'أسبوعي' : 'Weekly'}</SelectItem>
                  <SelectItem value="monthly">{language === 'fa' ? 'ماهانه' : language === 'ar' ? 'شهري' : 'Monthly'}</SelectItem>
                  <SelectItem value="quarterly">{language === 'fa' ? 'فصلی' : language === 'ar' ? 'ربع سنوي' : 'Quarterly'}</SelectItem>
                  <SelectItem value="yearly">{language === 'fa' ? 'سالانه' : language === 'ar' ? 'سنوي' : 'Yearly'}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>{t.filterByUser}</Label>
              <Select value={selectedUser} onValueChange={setSelectedUser}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{language === 'fa' ? 'همه کاربران' : language === 'ar' ? 'جميع المستخدمين' : 'All Users'}</SelectItem>
                  <SelectItem value="meysam">میثم کبریچی</SelectItem>
                  <SelectItem value="ahmad">احمد رضایی</SelectItem>
                  <SelectItem value="sara">سارا احمدی</SelectItem>
                  <SelectItem value="ali">علی محمدی</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>{language === 'fa' ? 'تاریخ خاص' : language === 'ar' ? 'تاريخ محدد' : 'Specific Date'}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full mt-2 justify-start">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    {date ? date.toLocaleDateString('fa-IR') : language === 'fa' ? 'انتخاب تاریخ' : language === 'ar' ? 'اختر التاريخ' : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sales Overview */}
      {(reportType === 'sales' || reportType === 'combined') && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Monthly Sales Trend */}
            <Card>
              <CardHeader>
                <CardTitle>
                  {language === 'fa' ? 'روند فروش ماهانه' : language === 'ar' ? 'اتجاه المبيعات الشهرية' : 'Monthly Sales Trend'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlySalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="sales" 
                      stroke="#6A5ACD" 
                      strokeWidth={2}
                      name={language === 'fa' ? 'فروش واقعی' : language === 'ar' ? 'المبيعات الفعلية' : 'Actual Sales'}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="target" 
                      stroke="#2C9AFF" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name={language === 'fa' ? 'هدف' : language === 'ar' ? 'الهدف' : 'Target'}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Sales by User */}
            <Card>
              <CardHeader>
                <CardTitle>
                  {language === 'fa' ? 'فروش به تفکیک کاربر' : language === 'ar' ? 'المبيعات حسب المستخدم' : 'Sales by User'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={salesByUserData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {salesByUserData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Sales by Region */}
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'fa' ? 'فروش به تفکیک منطقه' : language === 'ar' ? 'المبيعات حسب المنطقة' : 'Sales by Region'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesByRegionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="region" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#6A5ACD" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </>
      )}

      {/* Inventory Overview */}
      {(reportType === 'inventory' || reportType === 'combined') && (
        <Card>
          <CardHeader>
            <CardTitle>
              {language === 'fa' ? 'تحلیل سن موجودی' : language === 'ar' ? 'تحليل عمر المخزون' : 'Inventory Age Analysis'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={inventoryAgeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ category, percent }) => `${category}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {inventoryAgeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="space-y-4">
                {inventoryAgeData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span>{item.category}</span>
                    </div>
                    <Badge variant="outline">{item.value}%</Badge>
                  </div>
                ))}
                <div className="mt-6 p-4 bg-gradient-to-r from-[#6A5ACD]/10 to-[#2C9AFF]/10 rounded-lg">
                  <p className="text-sm text-gray-700">
                    {language === 'fa' 
                      ? '💡 توصیه: 10% از موجودی شما کند‌گردش است. بررسی و بازاریابی این محصولات توصیه می‌شود.'
                      : language === 'ar'
                      ? '💡 توصية: 10% من مخزونك بطيء الحركة. يوصى بمراجعة وتسويق هذه المنتجات.'
                      : '💡 Recommendation: 10% of your inventory is slow-moving. Review and marketing of these products is recommended.'}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Report Delivery */}
      <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
        <CardContent className="pt-6">
          <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
            <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="flex gap-2">
                <Mail className="w-8 h-8 text-blue-600" />
                <MessageSquare className="w-8 h-8 text-green-600" />
              </div>
              <div className={isRTL ? 'text-right' : ''}>
                <h3 className="text-[#222] mb-1">
                  {language === 'fa' ? 'ارسال خودکار گزارش‌ها' : language === 'ar' ? 'إرسال التقارير تلقائيًا' : 'Automated Report Delivery'}
                </h3>
                <p className="text-sm text-gray-700">
                  {language === 'fa' 
                    ? 'گزارش‌ها به‌صورت خودکار در فرمت PDF موبایل‌فرندلی تولید و از طریق واتساپ و ایمیل برای مدیران ارسال می‌شود.'
                    : language === 'ar'
                    ? 'يتم إنشاء التقارير تلقائيًا بتنسيق PDF متوافق مع الهاتف المحمول وإرسالها عبر واتساب والبريد الإلكتروني للمديرين.'
                    : 'Reports are automatically generated in mobile-friendly PDF format and sent via WhatsApp and email to managers.'}
                </p>
              </div>
            </div>
            <Button className="bg-[#6A5ACD] hover:bg-[#5a4abd] gap-2">
              <TrendingUp className="w-4 h-4" />
              {language === 'fa' ? 'تنظیم برنامه' : language === 'ar' ? 'إعداد الجدول' : 'Setup Schedule'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
