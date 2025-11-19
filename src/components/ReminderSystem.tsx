import { useState } from 'react';
import { useApp } from '../App';
import { translations } from './translations';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Bell, MessageSquare, Send, Settings, Check, Clock, X } from 'lucide-react';

const mockReminders = [
  { id: 1, invoiceId: 'INV-2024-0125', customer: 'شرکت نوین تجارت', phone: '+98 912 345 6789', dueDate: '1403/04/05', status: 'pending', attempts: 0 },
  { id: 2, invoiceId: 'INV-2024-0126', customer: 'Dubai Trading LLC', phone: '+971 50 123 4567', dueDate: '1403/04/05', status: 'sent', attempts: 1 },
  { id: 3, invoiceId: 'INV-2024-0123', customer: 'شرکت پارس صنعت', phone: '+98 912 876 5432', dueDate: '1403/04/02', status: 'delivered', attempts: 2 },
  { id: 4, invoiceId: 'INV-2024-0121', customer: 'Emirates Corp', phone: '+971 55 987 6543', dueDate: '1403/03/30', status: 'failed', attempts: 3 },
  { id: 5, invoiceId: 'INV-2024-0119', customer: 'شرکت صنایع پتروشیمی', phone: '+98 912 111 2222', dueDate: '1403/03/28', status: 'delivered', attempts: 1 },
];

export function ReminderSystem() {
  const { language } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';
  
  const [apiKey, setApiKey] = useState('U7Oh8He9cnbkifgC028SSEj8bwRLAbMsjas2F9myPyk94OXyAvqvAA480pAJ6TNi');
  const [webhookUrl, setWebhookUrl] = useState('https://api.kebritchi.com/webhook/whatsapp');
  const [showSettings, setShowSettings] = useState(false);

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { color: 'bg-yellow-500 hover:bg-yellow-600', icon: Clock, text: language === 'fa' ? 'در انتظار' : language === 'ar' ? 'قيد الانتظار' : 'Pending' };
      case 'sent':
        return { color: 'bg-blue-500 hover:bg-blue-600', icon: Send, text: language === 'fa' ? 'ارسال شده' : language === 'ar' ? 'تم الإرسال' : 'Sent' };
      case 'delivered':
        return { color: 'bg-green-500 hover:bg-green-600', icon: Check, text: language === 'fa' ? 'تحویل شده' : language === 'ar' ? 'تم التسليم' : 'Delivered' };
      case 'failed':
        return { color: 'bg-red-500 hover:bg-red-600', icon: X, text: language === 'fa' ? 'ناموفق' : language === 'ar' ? 'فشل' : 'Failed' };
      default:
        return { color: 'bg-gray-500', icon: Clock, text: status };
    }
  };

  const handleResend = (reminderId: number) => {
    alert(language === 'fa' 
      ? 'یادآوری در حال ارسال مجدد...' 
      : language === 'ar'
      ? 'جاري إعادة إرسال التذكير...'
      : 'Resending reminder...');
  };

  const handleSaveSettings = () => {
    alert(language === 'fa' 
      ? 'تنظیمات ذخیره شد' 
      : language === 'ar'
      ? 'تم حفظ الإعدادات'
      : 'Settings saved');
    setShowSettings(false);
  };

  return (
    <div className="space-y-6">
      <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
        <div>
          <h2 className="text-2xl text-[#222]">{t.reminders}</h2>
          <p className="text-gray-600 mt-1">
            {language === 'fa' ? 'سیستم یادآوری خودکار واتساپ' : language === 'ar' ? 'نظام تذكير واتساب الآلي' : 'Automated WhatsApp reminder system'}
          </p>
        </div>
        <Button 
          variant="outline" 
          className="gap-2"
          onClick={() => setShowSettings(!showSettings)}
        >
          <Settings className="w-4 h-4" />
          {t.settings}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'در انتظار' : language === 'ar' ? 'قيد الانتظار' : 'Pending'}</p>
                <p className="text-2xl text-yellow-600 mt-1">
                  {mockReminders.filter(r => r.status === 'pending').length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'ارسال شده' : language === 'ar' ? 'تم الإرسال' : 'Sent'}</p>
                <p className="text-2xl text-blue-600 mt-1">
                  {mockReminders.filter(r => r.status === 'sent').length}
                </p>
              </div>
              <Send className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'تحویل شده' : language === 'ar' ? 'تم التسليم' : 'Delivered'}</p>
                <p className="text-2xl text-green-600 mt-1">
                  {mockReminders.filter(r => r.status === 'delivered').length}
                </p>
              </div>
              <Check className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div>
                <p className="text-sm text-gray-600">{language === 'fa' ? 'ناموفق' : language === 'ar' ? 'فشل' : 'Failed'}</p>
                <p className="text-2xl text-red-600 mt-1">
                  {mockReminders.filter(r => r.status === 'failed').length}
                </p>
              </div>
              <X className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* WhatsApp Settings */}
      {showSettings && (
        <Card className="border-[#6A5ACD]">
          <CardHeader className="bg-[#6A5ACD]/5">
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#6A5ACD]" />
              {t.whatsappIntegration}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div>
              <Label>{t.apiKey}</Label>
              <Input
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="mt-2 font-mono text-sm"
                type="password"
              />
              <p className="text-xs text-gray-500 mt-1">
                {language === 'fa' 
                  ? 'کلید API برای اتصال به سرویس Autochat'
                  : language === 'ar'
                  ? 'مفتاح API للاتصال بخدمة Autochat'
                  : 'API key for Autochat service connection'}
              </p>
            </div>

            <div>
              <Label>{t.webhookURL}</Label>
              <Input
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="mt-2"
                placeholder="https://..."
              />
              <p className="text-xs text-gray-500 mt-1">
                {language === 'fa' 
                  ? 'آدرس webhook برای دریافت وضعیت پیام‌ها'
                  : language === 'ar'
                  ? 'عنوان webhook لتلقي حالة الرسائل'
                  : 'Webhook URL for receiving message status'}
              </p>
            </div>

            <div className="bg-[#F5F5F5] p-4 rounded-lg">
              <h4 className="text-sm mb-2">
                {language === 'fa' ? '⚙️ تنظیمات خودکار:' : language === 'ar' ? '⚙️ الإعدادات التلقائية:' : '⚙️ Auto Settings:'}
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• {language === 'fa' ? 'یادآوری 7 روز پس از ایجاد فاکتور' : language === 'ar' ? 'تذكير بعد 7 أيام من إنشاء الفاتورة' : 'Reminder 7 days after invoice creation'}</li>
                <li>• {language === 'fa' ? 'حداکثر 3 تلاش برای ارسال مجدد' : language === 'ar' ? 'حد أقصى 3 محاولات لإعادة الإرسال' : 'Maximum 3 retry attempts'}</li>
                <li>• {language === 'fa' ? 'اولویت بر اساس مبلغ فاکتور' : language === 'ar' ? 'الأولوية بناءً على مبلغ الفاتورة' : 'Priority based on invoice amount'}</li>
              </ul>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSaveSettings} className="flex-1 bg-[#6A5ACD] hover:bg-[#5a4abd]">
                {t.save}
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => setShowSettings(false)}>
                {t.cancel}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reminder Log */}
      <Card>
        <CardHeader>
          <CardTitle>{t.reminderLog}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.invoiceNumber}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.customer}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'شماره تماس' : language === 'ar' ? 'رقم الهاتف' : 'Phone'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'تاریخ سررسید' : language === 'ar' ? 'تاريخ الاستحقاق' : 'Due Date'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{language === 'fa' ? 'تلاش‌ها' : language === 'ar' ? 'المحاولات' : 'Attempts'}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.status}</TableHead>
                  <TableHead className={isRTL ? 'text-right' : ''}>{t.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockReminders.map((reminder) => {
                  const statusInfo = getStatusInfo(reminder.status);
                  const StatusIcon = statusInfo.icon;
                  
                  return (
                    <TableRow key={reminder.id}>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <span className="font-mono text-sm">{reminder.invoiceId}</span>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>{reminder.customer}</TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <span className="font-mono text-sm">{reminder.phone}</span>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>{reminder.dueDate}</TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <Badge variant="outline">{reminder.attempts}/3</Badge>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <Badge className={`${statusInfo.color} text-white`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusInfo.text}
                        </Badge>
                      </TableCell>
                      <TableCell className={isRTL ? 'text-right' : ''}>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleResend(reminder.id)}
                          disabled={reminder.status === 'delivered'}
                        >
                          <Send className="w-4 h-4 mr-1" />
                          {t.resendReminder}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* WhatsApp Integration Info */}
      <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <CardContent className="pt-6">
          <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <MessageSquare className="w-8 h-8 text-green-600 flex-shrink-0" />
            <div className={isRTL ? 'text-right' : ''}>
              <h3 className="text-[#222] mb-2">
                {language === 'fa' ? 'یکپارچگی با Autochat API' : language === 'ar' ? 'التكامل مع Autochat API' : 'Autochat API Integration'}
              </h3>
              <p className="text-sm text-gray-700">
                {language === 'fa' 
                  ? 'سیستم به‌طور خودکار یک هفته پس از ایجاد فاکتور، پیام یادآوری را از طریق واتساپ برای مشتریان ارسال می‌کند. تمامی وضعیت‌های ارسال و تحویل پیام‌ها به‌صورت real-time ردیابی می‌شود.'
                  : language === 'ar'
                  ? 'يرسل النظام تلقائيًا رسالة تذكير عبر واتساب للعملاء بعد أسبوع من إنشاء الفاتورة. يتم تتبع جميع حالات إرسال وتسليم الرسائل في الوقت الفعلي.'
                  : 'The system automatically sends WhatsApp reminder messages to customers one week after invoice creation. All message delivery statuses are tracked in real-time.'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
