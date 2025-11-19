import { useState } from 'react';
import { useApp } from '../App';
import { translations } from './translations';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { FileText, Plus, Search, Filter, Download, Share2, Edit, Trash2, Brain, Eye } from 'lucide-react';

const mockInvoices = [
  { id: 'INV-2024-0125', customer: 'شرکت نوین تجارت', date: '1403/03/28', amount: '12,500,000 تومان', currency: 'IRR', status: 'approved', profile: 'iran' },
  { id: 'INV-2024-0126', customer: 'Dubai Trading LLC', date: '1403/03/28', amount: '$8,500', currency: 'USD', status: 'pending', profile: 'dubai' },
  { id: 'INV-2024-0127', customer: 'شرکت پارس صنعت', date: '1403/03/27', amount: '9,800,000 تومان', currency: 'IRR', status: 'revised', profile: 'iran' },
  { id: 'INV-2024-0128', customer: 'Emirates Corp', date: '1403/03/27', amount: 'AED 15,200', currency: 'AED', status: 'pending', profile: 'dubai' },
  { id: 'INV-2024-0129', customer: 'شرکت صنایع پتروشیمی', date: '1403/03/26', amount: '25,000,000 تومان', currency: 'IRR', status: 'approved', profile: 'iran' },
  { id: 'INV-2024-0130', customer: 'Turkish Industries', date: '1403/03/26', amount: '₺45,000', currency: 'TRY', status: 'rejected', profile: 'dubai' },
];

export function InvoiceManagement() {
  const { language } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isAIDialogOpen, setIsAIDialogOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [viewInvoice, setViewInvoice] = useState<any>(null);

  // New Invoice Form State
  const [newInvoice, setNewInvoice] = useState({
    customer: '',
    currency: 'IRR',
    profile: 'iran',
    tax: '9',
    warranty: '12months',
    notes: '',
  });

  const filteredInvoices = mockInvoices.filter(invoice => {
    const matchesSearch = invoice.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          invoice.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const colors = {
      approved: 'bg-green-500 hover:bg-green-600',
      pending: 'bg-yellow-500 hover:bg-yellow-600',
      revised: 'bg-[#6A5ACD] hover:bg-[#5a4abd]',
      rejected: 'bg-red-500 hover:bg-red-600',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  const handleAIGenerate = () => {
    // Mock AI response
    alert(language === 'fa' 
      ? 'فاکتور با استفاده از هوش مصنوعی در حال تولید است...' 
      : language === 'ar'
      ? 'جاري إنشاء الفاتورة باستخدام الذكاء الاصطناعي...'
      : 'Generating invoice with AI...');
    setIsAIDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
        <div>
          <h2 className="text-2xl text-[#222]">{t.invoices}</h2>
          <p className="text-gray-600 mt-1">
            {language === 'fa' ? 'مدیریت فاکتورهای پیش‌فرم' : language === 'ar' ? 'إدارة الفواتير الأولية' : 'Manage proforma invoices'}
          </p>
        </div>
        <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Dialog open={isAIDialogOpen} onOpenChange={setIsAIDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Brain className="w-4 h-4" />
                {t.generateWithAI}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{t.aiInvoiceGenerator}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label>{t.enterInvoiceDetails}</Label>
                  <Textarea
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder={language === 'fa' 
                      ? 'مثال: فاکتور برای شرکت نوین تجارت، شامل 10 پمپ آب صنعتی به قیمت 1,200,000 تومان هر عدد و 5 شیر برقی به قیمت 450,000 تومان. مالیات 9 درصد و گارانتی 18 ماهه.'
                      : language === 'ar'
                      ? 'مثال: فاتورة لشركة نوفين تيجارات، تتضمن 10 مضخات مياه صناعية بسعر 1,200,000 تومان لكل وحدة و 5 صمامات كهربائية بسعر 450,000 تومان. ضريبة 9% وضمان 18 شهرًا.'
                      : 'Example: Invoice for Novin Trading Co., including 10 industrial water pumps at 1,200,000 Toman each and 5 electric valves at 450,000 Toman. 9% tax and 18-month warranty.'}
                    rows={6}
                    className="mt-2"
                  />
                </div>
                <div className="bg-[#F5F5F5] p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">
                    {language === 'fa' ? '💡 نکته: هر چه جزئیات بیشتری بدهید، نتیجه دقیق‌تر خواهد بود' :
                     language === 'ar' ? '💡 نصيحة: كلما قدمت تفاصيل أكثر، كانت النتيجة أكثر دقة' :
                     '💡 Tip: The more details you provide, the more accurate the result'}
                  </p>
                </div>
                <Button onClick={handleAIGenerate} className="w-full bg-[#6A5ACD] hover:bg-[#5a4abd]">
                  <Brain className="w-4 h-4 mr-2" />
                  {t.generateInvoice}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#6A5ACD] hover:bg-[#5a4abd] gap-2">
                <Plus className="w-4 h-4" />
                {t.createNewInvoice}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{t.createNewInvoice}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{t.customer}</Label>
                    <Input 
                      value={newInvoice.customer}
                      onChange={(e) => setNewInvoice({...newInvoice, customer: e.target.value})}
                      placeholder={language === 'fa' ? 'نام مشتری' : language === 'ar' ? 'اسم العميل' : 'Customer name'}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label>{t.currency}</Label>
                    <Select value={newInvoice.currency} onValueChange={(val) => setNewInvoice({...newInvoice, currency: val})}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="IRR">IRR - ریال ایران</SelectItem>
                        <SelectItem value="USD">USD - دلار آمریکا</SelectItem>
                        <SelectItem value="AED">AED - درهم امارات</SelectItem>
                        <SelectItem value="EUR">EUR - یورو</SelectItem>
                        <SelectItem value="TRY">TRY - لیر ترکیه</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{language === 'fa' ? 'پروفایل سربرگ' : language === 'ar' ? 'ملف الرأسية' : 'Header Profile'}</Label>
                    <Select value={newInvoice.profile} onValueChange={(val) => setNewInvoice({...newInvoice, profile: val})}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="iran">
                          {language === 'fa' ? 'پروفایل ایران (تهران)' : language === 'ar' ? 'ملف إيران (طهران)' : 'Iran Profile (Tehran)'}
                        </SelectItem>
                        <SelectItem value="dubai">
                          {language === 'fa' ? 'پروفایل دبی' : language === 'ar' ? 'ملف دبي' : 'Dubai Profile'}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>{t.warranty}</Label>
                    <Select value={newInvoice.warranty} onValueChange={(val) => setNewInvoice({...newInvoice, warranty: val})}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6months">{language === 'fa' ? '6 ماهه' : language === 'ar' ? '6 أشهر' : '6 Months'}</SelectItem>
                        <SelectItem value="12months">{language === 'fa' ? '12 ماهه' : language === 'ar' ? '12 شهرًا' : '12 Months'}</SelectItem>
                        <SelectItem value="18months">{language === 'fa' ? '18 ماهه' : language === 'ar' ? '18 شهرًا' : '18 Months'}</SelectItem>
                        <SelectItem value="24months">{language === 'fa' ? '24 ماهه' : language === 'ar' ? '24 شهرًا' : '24 Months'}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>{t.tax} (%)</Label>
                  <Input 
                    type="number"
                    value={newInvoice.tax}
                    onChange={(e) => setNewInvoice({...newInvoice, tax: e.target.value})}
                    placeholder="9"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label>{t.notes}</Label>
                  <Textarea
                    value={newInvoice.notes}
                    onChange={(e) => setNewInvoice({...newInvoice, notes: e.target.value})}
                    placeholder={language === 'fa' ? 'یادداشت‌های اضافی...' : language === 'ar' ? 'ملاحظات إضافية...' : 'Additional notes...'}
                    rows={3}
                    className="mt-2"
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1 bg-[#6A5ACD] hover:bg-[#5a4abd]">
                    {t.save}
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => setIsCreateDialogOpen(false)}>
                    {t.cancel}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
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
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{language === 'fa' ? 'همه' : language === 'ar' ? 'الكل' : 'All'}</SelectItem>
                <SelectItem value="approved">{t.approved}</SelectItem>
                <SelectItem value="pending">{t.pending}</SelectItem>
                <SelectItem value="revised">{t.revised}</SelectItem>
                <SelectItem value="rejected">{t.rejected}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.invoiceNumber}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.customer}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.date}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.amount}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.status}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <span className="font-mono text-sm">{invoice.id}</span>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>{invoice.customer}</TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>{invoice.date}</TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>{invoice.amount}</TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <Badge className={`${getStatusBadge(invoice.status)} text-white`}>
                        {t[invoice.status as keyof typeof t]}
                      </Badge>
                    </TableCell>
                    <TableCell className={isRTL ? 'text-right' : ''}>
                      <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <Button variant="ghost" size="icon" onClick={() => setViewInvoice(invoice)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Share2 className="w-4 h-4" />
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

      {/* View Invoice Dialog */}
      <Dialog open={!!viewInvoice} onOpenChange={() => setViewInvoice(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{language === 'fa' ? 'جزئیات فاکتور' : language === 'ar' ? 'تفاصيل الفاتورة' : 'Invoice Details'}</DialogTitle>
          </DialogHeader>
          {viewInvoice && (
            <div className="space-y-4 py-4">
              <div className="bg-gradient-to-r from-[#6A5ACD] to-[#2C9AFF] text-white p-6 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl mb-2">Kebritchi Trading Co.</h3>
                    <p className="text-sm text-white/90">
                      {viewInvoice.profile === 'iran' 
                        ? 'تهران، خیابان ولیعصر، پلاک 1234'
                        : 'Dubai, Business Bay, Office 456'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl">{viewInvoice.id}</p>
                    <p className="text-sm text-white/90">{viewInvoice.date}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">{t.customer}</p>
                  <p className="text-[#222] mt-1">{viewInvoice.customer}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">{t.amount}</p>
                  <p className="text-[#222] mt-1">{viewInvoice.amount}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="mb-3">{language === 'fa' ? 'اقلام فاکتور' : language === 'ar' ? 'عناصر الفاتورة' : 'Invoice Items'}</h4>
                <div className="bg-gray-50 p-4 rounded-lg text-center text-gray-500">
                  {language === 'fa' ? 'اطلاعات محصولات در اینجا نمایش داده می‌شود' :
                   language === 'ar' ? 'سيتم عرض معلومات المنتج هنا' :
                   'Product information will be displayed here'}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button className="flex-1 bg-[#6A5ACD] hover:bg-[#5a4abd]">
                  <Download className="w-4 h-4 mr-2" />
                  {t.exportPDF}
                </Button>
                <Button variant="outline" className="flex-1">
                  <Share2 className="w-4 h-4 mr-2" />
                  {t.share}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
