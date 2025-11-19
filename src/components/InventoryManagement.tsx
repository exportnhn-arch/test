import { useState } from 'react';
import { useApp } from '../App';
import { translations } from './translations';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Package, Search, Filter, Download, Upload, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const mockProducts = [
  { id: 1, sku: 'PUMP-A200', name: 'پمپ آب صنعتی مدل A200', category: 'پمپ', stock: 45, min: 20, lastUpdated: '1403/03/28', updatedBy: 'میثم کبریچی', image: '🔧' },
  { id: 2, sku: 'VALVE-2IN', name: 'شیر برقی 2 اینچ', category: 'شیرآلات', stock: 5, min: 15, lastUpdated: '1403/03/27', updatedBy: 'احمد رضایی', image: '⚙️' },
  { id: 3, sku: 'CONT-40A', name: 'کنتاکتور 40 آمپر', category: 'تجهیزات برقی', stock: 7, min: 20, lastUpdated: '1403/03/26', updatedBy: 'میثم کبریچی', image: '⚡' },
  { id: 4, sku: 'MOTOR-5HP', name: 'موتور الکتریکی 5 اسب', category: 'موتور', stock: 28, min: 10, lastUpdated: '1403/03/25', updatedBy: 'سارا احمدی', image: '🔌' },
  { id: 5, sku: 'PIPE-4IN-10M', name: 'لوله فولادی 4 اینچ - 10 متر', category: 'لوله', stock: 120, min: 50, lastUpdated: '1403/03/24', updatedBy: 'میثم کبریچی', image: '🔩' },
  { id: 6, sku: 'GAUGE-0-10BAR', name: 'فشارسنج 0-10 بار', category: 'ابزار دقیق', stock: 65, min: 30, lastUpdated: '1403/03/23', updatedBy: 'علی محمدی', image: '📊' },
];

const stockMovementData = [
  { month: 'دی', in: 245, out: 198 },
  { month: 'بهمن', in: 312, out: 256 },
  { month: 'اسفند', in: 289, out: 278 },
  { month: 'فروردین', in: 356, out: 312 },
  { month: 'اردیبهشت', in: 298, out: 289 },
  { month: 'خرداد', in: 421, out: 367 },
];

export function InventoryManagement() {
  const { language } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...Array.from(new Set(mockProducts.map(p => p.category)))];
  const lowStockCount = mockProducts.filter(p => p.stock < p.min).length;
  const totalValue = mockProducts.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div className="space-y-6">
      <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
        <div>
          <h2 className="text-2xl text-[#222]">{t.inventory}</h2>
          <p className="text-gray-600 mt-1">
            {language === 'fa' ? 'مدیریت موجودی و انبار' : language === 'ar' ? 'إدارة المخزون والمستودع' : 'Manage inventory and warehouse'}
          </p>
        </div>
        <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Button variant="outline" className="gap-2">
            <Upload className="w-4 h-4" />
            {t.addBatchImport}
          </Button>
          <Button className="bg-[#6A5ACD] hover:bg-[#5a4abd] gap-2">
            <Download className="w-4 h-4" />
            {t.exportStock}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'کل محصولات' : language === 'ar' ? 'إجمالي المنتجات' : 'Total Products'}</p>
                <p className="text-2xl text-[#222] mt-1">{mockProducts.length}</p>
              </div>
              <Package className="w-10 h-10 text-[#6A5ACD]" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{t.lowStock}</p>
                <p className="text-2xl text-red-600 mt-1">{lowStockCount}</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'کل واحدها' : language === 'ar' ? 'إجمالي الوحدات' : 'Total Units'}</p>
                <p className="text-2xl text-[#222] mt-1">{totalValue}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stock Movement Chart */}
      <Card>
        <CardHeader>
          <CardTitle>{t.stockMovement}</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stockMovementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="in" fill="#10b981" name={language === 'fa' ? 'ورودی' : language === 'ar' ? 'الوارد' : 'In'} />
              <Bar dataKey="out" fill="#ef4444" name={language === 'fa' ? 'خروجی' : language === 'ar' ? 'الصادر' : 'Out'} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <div className={`flex flex-col md:flex-row md:items-center gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
            <div className="flex-1 relative">
              <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.search}
                className={isRTL ? 'pr-10' : 'pl-10'}
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{language === 'fa' ? 'همه دسته‌ها' : language === 'ar' ? 'جميع الفئات' : 'All Categories'}</SelectItem>
                {categories.slice(1).map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.image}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.sku}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.name}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.category}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.stock}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.lastUpdated}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.updatedBy}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                        {product.image}
                      </div>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <span className="font-mono text-sm">{product.sku}</span>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>{product.name}</TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <Badge variant="outline">{product.category}</Badge>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className={product.stock < product.min ? 'text-red-600' : 'text-green-600'}>
                          {product.stock}
                        </span>
                        {product.stock < product.min && (
                          <Badge variant="destructive" className="text-xs">
                            {t.lowStock}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>{product.lastUpdated}</TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>{product.updatedBy}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
