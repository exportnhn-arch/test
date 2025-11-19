import { useApp } from '../App';
import { translations } from './translations';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { FileText, Package, Bell, Brain, Plus, TrendingUp, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const invoiceData = [
  { name: 'دی', value: 45 },
  { name: 'بهمن', value: 52 },
  { name: 'اسفند', value: 38 },
  { name: 'فروردین', value: 64 },
  { name: 'اردیبهشت', value: 58 },
  { name: 'خرداد', value: 71 },
];

const statusData = [
  { name: 'تایید شده', value: 125, color: '#10b981' },
  { name: 'در انتظار', value: 43, color: '#f59e0b' },
  { name: 'بازبینی', value: 18, color: '#6A5ACD' },
  { name: 'رد شده', value: 8, color: '#ef4444' },
];

const recentInvoices = [
  { id: 'INV-2024-0125', customer: 'شرکت نوین تجارت', date: '1403/03/28', amount: '12,500,000', status: 'approved' },
  { id: 'INV-2024-0126', customer: 'Dubai Trading LLC', date: '1403/03/28', amount: '$8,500', status: 'pending' },
  { id: 'INV-2024-0127', customer: 'شرکت پارس صنعت', date: '1403/03/27', amount: '9,800,000', status: 'revised' },
  { id: 'INV-2024-0128', customer: 'Emirates Corp', date: '1403/03/27', amount: 'AED 15,200', status: 'pending' },
];

const lowStockProducts = [
  { name: 'پمپ آب صنعتی مدل A200', sku: 'PUMP-A200', stock: 3, min: 10 },
  { name: 'شیر برقی 2 اینچ', sku: 'VALVE-2IN', stock: 5, min: 15 },
  { name: 'کنتاکتور 40 آمپر', sku: 'CONT-40A', stock: 7, min: 20 },
];

export function Dashboard() {
  const { language, setCurrentPage } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-[#6A5ACD] to-[#5a4abd] text-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-white">
              <span>{t.totalInvoices}</span>
              <FileText className="w-5 h-5" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">194</div>
            <p className="text-white/80 text-sm mt-1">
              <TrendingUp className="w-4 h-4 inline mr-1" />
              +12% {language === 'fa' ? 'از ماه قبل' : language === 'ar' ? 'من الشهر الماضي' : 'from last month'}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#2C9AFF] to-[#1c8aef]  text-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-white">
              <span>{t.inventoryValue}</span>
              <Package className="w-5 h-5" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">$1.2M</div>
            <p className="text-white/80 text-sm mt-1">
              {language === 'fa' ? '1,247 محصول' : language === 'ar' ? '1,247 منتج' : '1,247 products'}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#f59e0b] to-[#d97706] text-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-white">
              <span>{t.pendingReminders}</span>
              <Bell className="w-5 h-5" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">23</div>
            <p className="text-white/80 text-sm mt-1">
              {language === 'fa' ? '8 برای امروز' : language === 'ar' ? '8 لليوم' : '8 for today'}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#10b981] to-[#059669] text-white">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-white">
              <span>{t.aiGeneratedInvoices}</span>
              <Brain className="w-5 h-5" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">47</div>
            <p className="text-white/80 text-sm mt-1">
              {language === 'fa' ? 'این ماه' : language === 'ar' ? 'هذا الشهر' : 'this month'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>{t.quickActions}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button 
              className="bg-[#6A5ACD] hover:bg-[#5a4abd] h-auto py-4"
              onClick={() => setCurrentPage('invoices')}
            >
              <div className="flex flex-col items-center gap-2">
                <Plus className="w-6 h-6" />
                <span>{t.createInvoice}</span>
              </div>
            </Button>
            <Button 
              variant="outline"
              className="h-auto py-4"
              onClick={() => setCurrentPage('inventory')}
            >
              <div className="flex flex-col items-center gap-2">
                <Package className="w-6 h-6" />
                <span>{t.addProduct}</span>
              </div>
            </Button>
            <Button 
              variant="outline"
              className="h-auto py-4"
              onClick={() => setCurrentPage('inventory')}
            >
              <div className="flex flex-col items-center gap-2">
                <FileText className="w-6 h-6" />
                <span>{t.viewInventory}</span>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Invoice Trend */}
        <Card>
          <CardHeader>
            <CardTitle>
              {language === 'fa' ? 'روند فاکتورها' : language === 'ar' ? 'اتجاه الفواتير' : 'Invoice Trend'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={invoiceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#6A5ACD" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>
              {language === 'fa' ? 'توزیع وضعیت فاکتورها' : language === 'ar' ? 'توزيع حالة الفواتير' : 'Invoice Status Distribution'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Invoices & Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Invoices */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{t.recentInvoices}</span>
              <Button variant="ghost" size="sm" onClick={() => setCurrentPage('invoices')}>
                {language === 'fa' ? 'مشاهده همه' : language === 'ar' ? 'عرض الكل' : 'View All'}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentInvoices.map((invoice) => (
                <div key={invoice.id} className={`flex items-center justify-between p-3 bg-gray-50 rounded-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={isRTL ? 'text-right' : ''}>
                    <p className="text-sm text-[#222]">{invoice.id}</p>
                    <p className="text-xs text-gray-500">{invoice.customer}</p>
                  </div>
                  <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="text-sm">{invoice.amount}</span>
                    <Badge 
                      variant={
                        invoice.status === 'approved' ? 'default' : 
                        invoice.status === 'pending' ? 'secondary' : 
                        'outline'
                      }
                      className={
                        invoice.status === 'approved' ? 'bg-green-500 hover:bg-green-600' :
                        invoice.status === 'pending' ? 'bg-yellow-500 hover:bg-yellow-600' :
                        'bg-purple-500 hover:bg-purple-600 text-white'
                      }
                    >
                      {t[invoice.status as keyof typeof t]}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{t.lowStockAlerts}</span>
              <Button variant="ghost" size="sm" onClick={() => setCurrentPage('inventory')}>
                {language === 'fa' ? 'مشاهده همه' : language === 'ar' ? 'عرض الكل' : 'View All'}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowStockProducts.map((product) => (
                <div key={product.sku} className={`flex items-start gap-3 p-3 bg-red-50 rounded-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div className={`flex-1 ${isRTL ? 'text-right' : ''}`}>
                    <p className="text-sm text-[#222]">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.sku}</p>
                    <p className="text-xs text-red-600 mt-1">
                      {language === 'fa' ? `موجودی: ${product.stock} (حداقل: ${product.min})` : 
                       language === 'ar' ? `المخزون: ${product.stock} (الحد الأدنى: ${product.min})` :
                       `Stock: ${product.stock} (Min: ${product.min})`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
