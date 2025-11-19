import { useState } from 'react';
import { useApp } from '../App';
import { translations } from './translations';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Search, Download, Share2, Plus, Edit, Trash2, Globe } from 'lucide-react';

const mockPriceList = [
  { id: 1, image: '🔧', name: 'پمپ آب صنعتی مدل A200', nameEn: 'Industrial Water Pump Model A200', description: 'پمپ آب صنعتی با قدرت 5 اسب بخار', descriptionEn: '5HP Industrial water pump', warranty: '18 ماهه', warrantyEn: '18 Months', price: '12,500,000', priceEn: '$450', category: 'پمپ' },
  { id: 2, image: '⚙️', name: 'شیر برقی 2 اینچ', nameEn: 'Electric Valve 2 Inch', description: 'شیر برقی با قطر 2 اینچ', descriptionEn: '2 inch electric valve', warranty: '12 ماهه', warrantyEn: '12 Months', price: '3,200,000', priceEn: '$115', category: 'شیرآلات' },
  { id: 3, image: '⚡', name: 'کنتاکتور 40 آمپر', nameEn: 'Contactor 40A', description: 'کنتاکتور صنعتی 40 آمپر', descriptionEn: 'Industrial 40A contactor', warranty: '24 ماهه', warrantyEn: '24 Months', price: '1,850,000', priceEn: '$67', category: 'تجهیزات برقی' },
  { id: 4, image: '🔌', name: 'موتور الکتریکی 5 اسب', nameEn: 'Electric Motor 5HP', description: 'موتور الکتریکی سه فاز', descriptionEn: 'Three-phase electric motor', warranty: '18 ماهه', warrantyEn: '18 Months', price: '8,900,000', priceEn: '$320', category: 'موتور' },
  { id: 5, image: '🔩', name: 'لوله فولادی 4 اینچ', nameEn: 'Steel Pipe 4 Inch', description: 'لوله فولادی 4 اینچ - هر متر', descriptionEn: 'Steel pipe 4 inch - per meter', warranty: '6 ماهه', warrantyEn: '6 Months', price: '450,000', priceEn: '$16', category: 'لوله' },
];

export function PriceListManagement() {
  const { language } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [viewLanguage, setViewLanguage] = useState<'fa' | 'en'>(language === 'en' ? 'en' : 'fa');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredProducts = mockPriceList.filter(product => {
    const nameToSearch = viewLanguage === 'fa' ? product.name : product.nameEn;
    return nameToSearch.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleExportPDF = () => {
    alert(language === 'fa' 
      ? 'در حال تولید فایل PDF...' 
      : language === 'ar' 
      ? 'جاري إنشاء ملف PDF...'
      : 'Generating PDF...');
  };

  const handleShare = () => {
    alert(language === 'fa' 
      ? 'لینک اشتراک‌گذاری کپی شد!' 
      : language === 'ar' 
      ? 'تم نسخ رابط المشاركة!'
      : 'Share link copied!');
  };

  return (
    <div className="space-y-6">
      <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
        <div>
          <h2 className="text-2xl text-[#222]">{t.priceList}</h2>
          <p className="text-gray-600 mt-1">
            {language === 'fa' ? 'مدیریت لیست قیمت محصولات' : language === 'ar' ? 'إدارة قائمة أسعار المنتجات' : 'Manage product price list'}
          </p>
        </div>
        <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Plus className="w-4 h-4" />
                {t.addProduct}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{t.addProduct}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{language === 'fa' ? 'نام محصول (فارسی)' : language === 'ar' ? 'اسم المنتج (فارسي)' : 'Product Name (Persian)'}</Label>
                    <Input placeholder="پمپ آب صنعتی" className="mt-2" />
                  </div>
                  <div>
                    <Label>{language === 'fa' ? 'نام محصول (انگلیسی)' : language === 'ar' ? 'اسم المنتج (إنجليزي)' : 'Product Name (English)'}</Label>
                    <Input placeholder="Industrial Water Pump" className="mt-2" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{language === 'fa' ? 'توضیحات (فارسی)' : language === 'ar' ? 'الوصف (فارسي)' : 'Description (Persian)'}</Label>
                    <Textarea placeholder="توضیحات محصول..." rows={3} className="mt-2" />
                  </div>
                  <div>
                    <Label>{language === 'fa' ? 'توضیحات (انگلیسی)' : language === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}</Label>
                    <Textarea placeholder="Product description..." rows={3} className="mt-2" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>{language === 'fa' ? 'قیمت (تومان)' : language === 'ar' ? 'السعر (تومان)' : 'Price (Toman)'}</Label>
                    <Input placeholder="12,500,000" className="mt-2" />
                  </div>
                  <div>
                    <Label>{language === 'fa' ? 'قیمت (دلار)' : language === 'ar' ? 'السعر (دولار)' : 'Price (USD)'}</Label>
                    <Input placeholder="450" className="mt-2" />
                  </div>
                  <div>
                    <Label>{t.warranty}</Label>
                    <Select>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder={language === 'fa' ? 'انتخاب کنید' : language === 'ar' ? 'اختر' : 'Select'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6">{language === 'fa' ? '6 ماهه' : language === 'ar' ? '6 أشهر' : '6 Months'}</SelectItem>
                        <SelectItem value="12">{language === 'fa' ? '12 ماهه' : language === 'ar' ? '12 شهرًا' : '12 Months'}</SelectItem>
                        <SelectItem value="18">{language === 'fa' ? '18 ماهه' : language === 'ar' ? '18 شهرًا' : '18 Months'}</SelectItem>
                        <SelectItem value="24">{language === 'fa' ? '24 ماهه' : language === 'ar' ? '24 شهرًا' : '24 Months'}</SelectItem>
                      </SelectContent>
                    </Select>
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

          <Button variant="outline" className="gap-2" onClick={handleShare}>
            <Share2 className="w-4 h-4" />
            {t.share}
          </Button>
          <Button className="bg-[#6A5ACD] hover:bg-[#5a4abd] gap-2" onClick={handleExportPDF}>
            <Download className="w-4 h-4" />
            {t.exportPDF}
          </Button>
        </div>
      </div>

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
            <Select value={viewLanguage} onValueChange={(val: 'fa' | 'en') => setViewLanguage(val)}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Globe className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fa">
                  {language === 'fa' ? 'نمایش فارسی' : language === 'ar' ? 'عرض الفارسية' : 'Persian View'}
                </SelectItem>
                <SelectItem value="en">
                  {language === 'fa' ? 'نمایش انگلیسی' : language === 'ar' ? 'عرض الإنجليزية' : 'English View'}
                </SelectItem>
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
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.name}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.description}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.warranty}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.price}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <div className="w-12 h-12 bg-gradient-to-br from-[#6A5ACD] to-[#2C9AFF] rounded-lg flex items-center justify-center text-2xl">
                        {product.image}
                      </div>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <div>
                        <p className="text-[#222]">{viewLanguage === 'fa' ? product.name : product.nameEn}</p>
                        <Badge variant="outline" className="mt-1">{product.category}</Badge>
                      </div>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <p className="text-sm text-gray-600">
                        {viewLanguage === 'fa' ? product.description : product.descriptionEn}
                      </p>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      {viewLanguage === 'fa' ? product.warranty : product.warrantyEn}
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <p className="text-[#222]">{viewLanguage === 'fa' ? product.price : product.priceEn}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {viewLanguage === 'fa' ? 'تومان' : 'USD'}
                      </p>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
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

      {/* Export Preview */}
      <Card className="bg-gradient-to-br from-[#6A5ACD]/10 to-[#2C9AFF]/10 border-[#6A5ACD]/20">
        <CardContent className="pt-6">
          <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Download className="w-8 h-8 text-[#6A5ACD]" />
            <div className={isRTL ? 'text-right' : ''}>
              <h3 className="text-[#222]">
                {language === 'fa' ? 'خروجی چندزبانه' : language === 'ar' ? 'تصدير متعدد اللغات' : 'Multi-language Export'}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {language === 'fa' 
                  ? 'لیست قیمت را در قالب PDF با فرمت‌های دسکتاپ و موبایل دانلود کنید یا لینک وب را به اشتراک بگذارید'
                  : language === 'ar'
                  ? 'قم بتنزيل قائمة الأسعار بصيغة PDF بتنسيقات سطح المكتب والجوال أو شارك الرابط عبر الإنترنت'
                  : 'Download price list in PDF format with desktop and mobile layouts or share web link'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
