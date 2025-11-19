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
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { UserCheck, Search, Plus, Phone, Mail, MessageSquare, Calendar, TrendingUp, Tag, Clock, CheckCircle } from 'lucide-react';

const mockCustomers = [
  { 
    id: 1, 
    name: 'شرکت نوین تجارت', 
    contact: 'علی محمدی',
    phone: '+98 912 345 6789',
    email: 'info@novin.com',
    leadSource: 'whatsapp',
    grade: 'A',
    probability: 85,
    companySize: 'medium',
    language: 'fa',
    salesOwner: 'میثم کبریچی',
    lastContact: '1403/03/28',
    nextAction: '1403/04/05',
  },
  {
    id: 2,
    name: 'Dubai Trading LLC',
    contact: 'Ahmed Al-Rashid',
    phone: '+971 50 123 4567',
    email: 'ahmed@dubaitrading.ae',
    leadSource: 'expo',
    grade: 'B',
    probability: 65,
    companySize: 'large',
    language: 'en',
    salesOwner: 'احمد رضایی',
    lastContact: '1403/03/27',
    nextAction: '1403/04/02',
  },
];

const followUpLogs = [
  { date: '1403/03/28', type: 'call', note: 'تماس تلفنی - بررسی نیاز به محصولات جدید', user: 'میثم کبریچی', tag: 'important' },
  { date: '1403/03/25', type: 'whatsapp', note: 'ارسال لیست قیمت جدید', user: 'میثم کبریچی', tag: 'normal' },
  { date: '1403/03/20', type: 'meeting', note: 'جلسه حضوری - مذاکره قرارداد', user: 'احمد رضایی', tag: 'urgent' },
];

export function CRMManagement() {
  const { language } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [viewCustomer, setViewCustomer] = useState<any>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredCustomers = mockCustomers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          customer.contact.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === 'all' || customer.grade === gradeFilter;
    return matchesSearch && matchesGrade;
  });

  const getGradeBadge = (grade: string) => {
    const colors = {
      A: 'bg-green-500 hover:bg-green-600',
      B: 'bg-blue-500 hover:bg-blue-600',
      C: 'bg-yellow-500 hover:bg-yellow-600',
      D: 'bg-gray-500 hover:bg-gray-600',
    };
    return colors[grade as keyof typeof colors] || 'bg-gray-500';
  };

  const getSourceBadge = (source: string) => {
    const labels = {
      whatsapp: { icon: MessageSquare, text: language === 'fa' ? 'واتساپ' : 'WhatsApp', color: 'bg-green-600' },
      website: { icon: Phone, text: language === 'fa' ? 'وب‌سایت' : 'Website', color: 'bg-blue-600' },
      instagram: { icon: Phone, text: language === 'fa' ? 'اینستاگرام' : 'Instagram', color: 'bg-pink-600' },
      expo: { icon: Phone, text: language === 'fa' ? 'نمایشگاه' : 'Expo', color: 'bg-purple-600' },
      salesAgent: { icon: Phone, text: language === 'fa' ? 'نماینده' : 'Agent', color: 'bg-orange-600' },
      repeat: { icon: Phone, text: language === 'fa' ? 'تکراری' : 'Repeat', color: 'bg-teal-600' },
    };
    return labels[source as keyof typeof labels] || labels.website;
  };

  const getTagColor = (tag: string) => {
    const colors = {
      urgent: 'bg-red-500 text-white',
      important: 'bg-orange-500 text-white',
      normal: 'bg-blue-500 text-white',
    };
    return colors[tag as keyof typeof colors] || 'bg-gray-500 text-white';
  };

  return (
    <div className="space-y-6">
      <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <UserCheck className="w-8 h-8 text-[#6A5ACD]" />
          <div>
            <h2 className="text-2xl text-[#222]">{t.crm}</h2>
            <p className="text-gray-600 mt-1">
              {language === 'fa' ? 'مدیریت ارتباط با مشتری و پیگیری فروش' : language === 'ar' ? 'إدارة علاقات العملاء ومتابعة المبيعات' : 'Customer Relationship Management'}
            </p>
          </div>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#6A5ACD] hover:bg-[#5a4abd] gap-2">
              <Plus className="w-4 h-4" />
              {language === 'fa' ? 'افزودن مشتری' : language === 'ar' ? 'إضافة عميل' : 'Add Customer'}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{language === 'fa' ? 'افزودن مشتری جدید' : language === 'ar' ? 'إضافة عميل جديد' : 'Add New Customer'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>{language === 'fa' ? 'نام شرکت' : language === 'ar' ? 'اسم الشركة' : 'Company Name'}</Label>
                  <Input placeholder={language === 'fa' ? 'شرکت...' : 'Company...'} className="mt-2" />
                </div>
                <div>
                  <Label>{language === 'fa' ? 'شخص تماس' : language === 'ar' ? 'شخص الاتصال' : 'Contact Person'}</Label>
                  <Input placeholder={language === 'fa' ? 'نام و نام خانوادگی' : 'Full name'} className="mt-2" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {language === 'fa' ? 'تلفن' : language === 'ar' ? 'الهاتف' : 'Phone'}
                  </Label>
                  <Input placeholder="+98 912 345 6789" className="mt-2" />
                </div>
                <div>
                  <Label className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {language === 'fa' ? 'ایمیل' : language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </Label>
                  <Input type="email" placeholder="email@example.com" className="mt-2" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>{t.leadSource}</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whatsapp">{t.whatsappSource}</SelectItem>
                      <SelectItem value="website">{t.websiteSource}</SelectItem>
                      <SelectItem value="instagram">{t.instagramSource}</SelectItem>
                      <SelectItem value="salesAgent">{t.salesAgentSource}</SelectItem>
                      <SelectItem value="expo">{t.expoSource}</SelectItem>
                      <SelectItem value="repeat">{t.repeatSource}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>{t.companySize}</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">{language === 'fa' ? 'کوچک' : language === 'ar' ? 'صغير' : 'Small'}</SelectItem>
                      <SelectItem value="medium">{language === 'fa' ? 'متوسط' : language === 'ar' ? 'متوسط' : 'Medium'}</SelectItem>
                      <SelectItem value="large">{language === 'fa' ? 'بزرگ' : language === 'ar' ? 'كبير' : 'Large'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>{t.customerGrade}</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A - {language === 'fa' ? 'عالی' : 'Excellent'}</SelectItem>
                      <SelectItem value="B">B - {language === 'fa' ? 'خوب' : 'Good'}</SelectItem>
                      <SelectItem value="C">C - {language === 'fa' ? 'متوسط' : 'Average'}</SelectItem>
                      <SelectItem value="D">D - {language === 'fa' ? 'ضعیف' : 'Poor'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>{t.preferredLanguage}</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fa">فارسی</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ar">العربية</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>{t.salesOwner}</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="meysam">میثم کبریچی</SelectItem>
                      <SelectItem value="ahmad">احمد رضایی</SelectItem>
                      <SelectItem value="sara">سارا احمدی</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>{t.closingProbability} (%)</Label>
                <Input type="number" placeholder="50" min="0" max="100" className="mt-2" />
              </div>

              <div>
                <Label>{t.customerPreferences}</Label>
                <Textarea 
                  placeholder={language === 'fa' ? 'ترجیحات و نیازهای مشتری...' : 'Customer preferences and needs...'}
                  rows={3}
                  className="mt-2"
                />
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'کل مشتریان' : language === 'ar' ? 'إجمالي العملاء' : 'Total Customers'}</p>
                <p className="text-2xl text-[#222] mt-1">{mockCustomers.length}</p>
              </div>
              <UserCheck className="w-10 h-10 text-[#6A5ACD]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'درجه A' : 'Grade A'}</p>
                <p className="text-2xl text-green-600 mt-1">{mockCustomers.filter(c => c.grade === 'A').length}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'پیگیری امروز' : 'Follow-ups Today'}</p>
                <p className="text-2xl text-orange-600 mt-1">5</p>
              </div>
              <Clock className="w-10 h-10 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'احتمال بالا' : 'High Probability'}</p>
                <p className="text-2xl text-blue-600 mt-1">{mockCustomers.filter(c => c.probability > 70).length}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customers Table */}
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
            <Select value={gradeFilter} onValueChange={setGradeFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{language === 'fa' ? 'همه درجات' : 'All Grades'}</SelectItem>
                <SelectItem value="A">Grade A</SelectItem>
                <SelectItem value="B">Grade B</SelectItem>
                <SelectItem value="C">Grade C</SelectItem>
                <SelectItem value="D">Grade D</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'شرکت' : 'Company'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'تماس' : 'Contact'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.leadSource}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.customerGrade}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'احتمال' : 'Probability'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.salesOwner}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'اقدام بعدی' : 'Next Action'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((customer) => {
                  const source = getSourceBadge(customer.leadSource);
                  const SourceIcon = source.icon;
                  
                  return (
                    <TableRow key={customer.id}>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <div>
                          <p className="text-[#222]">{customer.name}</p>
                          <p className="text-xs text-gray-500">{customer.companySize}</p>
                        </div>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <div>
                          <p className="text-sm">{customer.contact}</p>
                          <p className="text-xs text-gray-500">{customer.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <Badge className={`${source.color} text-white`}>
                          <SourceIcon className="w-3 h-3 mr-1" />
                          {source.text}
                        </Badge>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <Badge className={`${getGradeBadge(customer.grade)} text-white`}>
                          {customer.grade}
                        </Badge>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${customer.probability > 70 ? 'bg-green-500' : customer.probability > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${customer.probability}%` }}
                            />
                          </div>
                          <span className="text-sm">{customer.probability}%</span>
                        </div>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>{customer.salesOwner}</TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <Badge variant="outline">{customer.nextAction}</Badge>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setViewCustomer(customer)}
                          >
                            {t.view}
                          </Button>
                          <Button variant="ghost" size="icon">
                            <MessageSquare className="w-4 h-4 text-green-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Customer Details Dialog */}
      <Dialog open={!!viewCustomer} onOpenChange={() => setViewCustomer(null)}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{viewCustomer?.name}</DialogTitle>
          </DialogHeader>
          {viewCustomer && (
            <Tabs defaultValue="timeline" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="timeline">{t.customerTimeline}</TabsTrigger>
                <TabsTrigger value="invoices">{t.invoices}</TabsTrigger>
                <TabsTrigger value="followup">{t.followUpSystem}</TabsTrigger>
              </TabsList>

              <TabsContent value="timeline" className="space-y-4">
                <div className="space-y-4">
                  {followUpLogs.map((log, i) => (
                    <div key={i} className={`flex gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${log.type === 'call' ? 'bg-blue-100' : log.type === 'whatsapp' ? 'bg-green-100' : 'bg-purple-100'}`}>
                          {log.type === 'call' && <Phone className="w-5 h-5 text-blue-600" />}
                          {log.type === 'whatsapp' && <MessageSquare className="w-5 h-5 text-green-600" />}
                          {log.type === 'meeting' && <Calendar className="w-5 h-5 text-purple-600" />}
                        </div>
                        {i < followUpLogs.length - 1 && (
                          <div className="w-0.5 h-full bg-gray-200 my-2" />
                        )}
                      </div>
                      <Card className="flex-1">
                        <CardContent className="pt-4">
                          <div className={`flex items-start justify-between mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <div>
                              <Badge className={getTagColor(log.tag)}>{log.tag}</Badge>
                              <p className="text-sm text-gray-500 mt-1">{log.date} - {log.user}</p>
                            </div>
                          </div>
                          <p className={isRTL ? 'text-right' : ''}>{log.note}</p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>

                <Button className="w-full bg-[#6A5ACD] hover:bg-[#5a4abd]">
                  <Plus className="w-4 h-4 mr-2" />
                  {language === 'fa' ? 'افزودن یادداشت' : language === 'ar' ? 'إضافة ملاحظة' : 'Add Note'}
                </Button>
              </TabsContent>

              <TabsContent value="invoices">
                <div className="text-center py-8 text-gray-500">
                  {language === 'fa' ? 'فاکتورهای مرتبط با این مشتری' : 'Related invoices for this customer'}
                </div>
              </TabsContent>

              <TabsContent value="followup" className="space-y-4">
                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <div>
                      <Label>{t.nextAction}</Label>
                      <Input 
                        type="date"
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>{language === 'fa' ? 'نوع پیگیری' : 'Follow-up Type'}</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="call">{t.calls}</SelectItem>
                          <SelectItem value="whatsapp">{t.whatsappMessages}</SelectItem>
                          <SelectItem value="meeting">{language === 'fa' ? 'جلسه' : 'Meeting'}</SelectItem>
                          <SelectItem value="email">{language === 'fa' ? 'ایمیل' : 'Email'}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>{language === 'fa' ? 'یادداشت' : 'Note'}</Label>
                      <Textarea 
                        placeholder={language === 'fa' ? 'جزئیات پیگیری...' : 'Follow-up details...'}
                        rows={4}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>{language === 'fa' ? 'برچسب اولویت' : 'Priority Tag'}</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="urgent">
                            <Badge className="bg-red-500">{language === 'fa' ? 'فوری' : 'Urgent'}</Badge>
                          </SelectItem>
                          <SelectItem value="important">
                            <Badge className="bg-orange-500">{language === 'fa' ? 'مهم' : 'Important'}</Badge>
                          </SelectItem>
                          <SelectItem value="normal">
                            <Badge className="bg-blue-500">{language === 'fa' ? 'عادی' : 'Normal'}</Badge>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button className="w-full bg-[#6A5ACD] hover:bg-[#5a4abd]">
                      {language === 'fa' ? 'ذخیره پیگیری' : 'Save Follow-up'}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
