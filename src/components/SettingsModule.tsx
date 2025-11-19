import { useState } from 'react';
import { useApp } from '../App';
import { translations } from './translations';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Settings, Globe, Users, User, MessageSquare, BookOpen, Chrome, Building2, Moon, Sun, Key, Webhook, Mail, Phone, Code } from 'lucide-react';

export function SettingsModule() {
  const { language, darkMode, setDarkMode } = useApp();
  const t = translations[language];
  const isRTL = language === 'fa' || language === 'ar';

  const [settings, setSettings] = useState({
    timezone: 'Asia/Tehran',
    currency: 'IRR',
    dateFormat: 'shamsi',
    defaultProfile: 'iran',
    companyLogoIran: null,
    companyLogoDubai: null,
    invoiceFooter: '',
    autochatApiKey: 'U7Oh8He9cnbkifgC028SSEj8bwRLAbMsjas2F9myPyk94OXyAvqvAA480pAJ6TNi',
    autochatSecretKey: '',
    businessPhone: '+98 912 345 6789',
    webhookUrl: 'https://api.kebritchi.com/webhook',
  });

  return (
    <div className="space-y-6">
      <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <Settings className="w-8 h-8 text-[#6A5ACD]" />
        <div>
          <h2 className="text-2xl text-[#222]">{t.settings}</h2>
          <p className="text-gray-600 mt-1">
            {language === 'fa' ? 'تنظیمات سیستم و پیکربندی' : language === 'ar' ? 'إعدادات النظام والتكوين' : 'System settings and configuration'}
          </p>
        </div>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 h-auto">
          <TabsTrigger value="general" className="gap-2">
            <Globe className="w-4 h-4" />
            <span className="hidden md:inline">{t.generalSettings}</span>
          </TabsTrigger>
          <TabsTrigger value="profile" className="gap-2">
            <User className="w-4 h-4" />
            <span className="hidden md:inline">{t.myProfile}</span>
          </TabsTrigger>
          <TabsTrigger value="profiles" className="gap-2">
            <Building2 className="w-4 h-4" />
            <span className="hidden md:inline">{t.multiProfile}</span>
          </TabsTrigger>
          <TabsTrigger value="whatsapp" className="gap-2">
            <MessageSquare className="w-4 h-4" />
            <span className="hidden md:inline">WhatsApp</span>
          </TabsTrigger>
          <TabsTrigger value="docs" className="gap-2">
            <BookOpen className="w-4 h-4" />
            <span className="hidden md:inline">{t.autochatDocs}</span>
          </TabsTrigger>
          <TabsTrigger value="extension" className="gap-2">
            <Chrome className="w-4 h-4" />
            <span className="hidden md:inline">{t.chromeExtension}</span>
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t.generalSettings}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label>{t.selectLanguage}</Label>
                  <Select value={language} defaultValue="fa">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fa">فارسی (Persian)</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ar">العربية (Arabic)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>{t.timezone}</Label>
                  <Select value={settings.timezone} onValueChange={(val) => setSettings({...settings, timezone: val})}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Tehran">Asia/Tehran (GMT+3:30)</SelectItem>
                      <SelectItem value="Asia/Dubai">Asia/Dubai (GMT+4:00)</SelectItem>
                      <SelectItem value="Europe/Istanbul">Europe/Istanbul (GMT+3:00)</SelectItem>
                      <SelectItem value="UTC">UTC (GMT+0:00)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>{t.currencyDefault}</Label>
                  <Select value={settings.currency} onValueChange={(val) => setSettings({...settings, currency: val})}>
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

                <div>
                  <Label>{t.dateFormat}</Label>
                  <Select value={settings.dateFormat} onValueChange={(val) => setSettings({...settings, dateFormat: val})}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="shamsi">{t.shamsi} (1403/03/28)</SelectItem>
                      <SelectItem value="gregorian">{t.gregorian} (2024/06/18)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : ''}>
                  <Label>{t.darkMode}</Label>
                  <p className="text-sm text-gray-500 mt-1">
                    {language === 'fa' ? 'فعال‌سازی حالت تاریک برای کل سیستم' : language === 'ar' ? 'تمكين الوضع الداكن للنظام' : 'Enable dark mode for entire system'}
                  </p>
                </div>
                <Switch checked={darkMode} onCheckedChange={setDarkMode} />
              </div>

              <div>
                <Label>{t.invoiceFooter}</Label>
                <Textarea
                  placeholder={language === 'fa' ? 'متن پاورقی فاکتور...' : language === 'ar' ? 'نص تذييل الفاتورة...' : 'Invoice footer text...'}
                  rows={4}
                  className="mt-2"
                />
              </div>

              <Button className="w-full bg-[#6A5ACD] hover:bg-[#5a4abd]">
                {t.save}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* My Profile */}
        <TabsContent value="profile" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t.myProfile}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-[#6A5ACD] rounded-full flex items-center justify-center text-white text-2xl">
                  م
                </div>
                <Button variant="outline">{t.profilePicture}</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label>{language === 'fa' ? 'نام کامل' : language === 'ar' ? 'الاسم الكامل' : 'Full Name'}</Label>
                  <Input defaultValue="میثم کبریچی" className="mt-2" />
                </div>

                <div>
                  <Label>{t.username}</Label>
                  <Input defaultValue="meysam" disabled className="mt-2" />
                </div>

                <div>
                  <Label>{language === 'fa' ? 'ایمیل' : language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</Label>
                  <Input type="email" defaultValue="meysam@kebritchi.com" className="mt-2" />
                </div>

                <div>
                  <Label>{t.mobile}</Label>
                  <Input defaultValue="+98 912 345 6789" className="mt-2" />
                </div>

                <div>
                  <Label>{t.whatsappNumber}</Label>
                  <Input defaultValue="+98 912 345 6789" className="mt-2" />
                </div>

                <div>
                  <Label>{t.languagePreference}</Label>
                  <Select defaultValue="fa">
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
              </div>

              <Separator />

              <div>
                <h4 className="mb-3">{t.changePassword}</h4>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label>{language === 'fa' ? 'رمز عبور فعلی' : language === 'ar' ? 'كلمة المرور الحالية' : 'Current Password'}</Label>
                    <Input type="password" className="mt-2" />
                  </div>
                  <div>
                    <Label>{language === 'fa' ? 'رمز عبور جدید' : language === 'ar' ? 'كلمة مرور جديدة' : 'New Password'}</Label>
                    <Input type="password" className="mt-2" />
                  </div>
                  <div>
                    <Label>{language === 'fa' ? 'تکرار رمز عبور جدید' : language === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}</Label>
                    <Input type="password" className="mt-2" />
                  </div>
                </div>
              </div>

              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : ''}>
                  <Label>{t.twoStepLogin}</Label>
                  <p className="text-sm text-gray-500 mt-1">
                    {language === 'fa' ? 'افزودن لایه امنیتی اضافی' : language === 'ar' ? 'إضافة طبقة أمان إضافية' : 'Add extra security layer'}
                  </p>
                </div>
                <Switch />
              </div>

              <Button className="w-full bg-[#6A5ACD] hover:bg-[#5a4abd]">
                {t.save}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Multi Profiles */}
        <TabsContent value="profiles" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{t.multiProfile}</span>
                <Button variant="outline" size="sm">
                  {t.addNewProfile}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'iran', name: 'Iran Profile', location: 'Tehran', active: true },
                { id: 'dubai', name: 'Dubai Profile', location: 'Dubai', active: true },
              ].map((profile) => (
                <Card key={profile.id} className="border-2">
                  <CardContent className="pt-6">
                    <div className={`flex items-start justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className="w-12 h-12 bg-gradient-to-br from-[#6A5ACD] to-[#2C9AFF] rounded-lg flex items-center justify-center text-white">
                          {profile.name.charAt(0)}
                        </div>
                        <div className={isRTL ? 'text-right' : ''}>
                          <h4 className="text-[#222]">{profile.name}</h4>
                          <p className="text-sm text-gray-500">{profile.location}</p>
                          <Badge className="mt-2 bg-green-500">{language === 'fa' ? 'فعال' : language === 'ar' ? 'نشط' : 'Active'}</Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">{t.edit}</Button>
                        {settings.defaultProfile !== profile.id && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSettings({...settings, defaultProfile: profile.id})}
                          >
                            {language === 'fa' ? 'پیش‌فرض' : language === 'ar' ? 'افتراضي' : 'Set Default'}
                          </Button>
                        )}
                        {settings.defaultProfile === profile.id && (
                          <Badge variant="outline">{language === 'fa' ? 'پیش‌فرض' : language === 'ar' ? 'افتراضي' : 'Default'}</Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* WhatsApp Integration */}
        <TabsContent value="whatsapp" className="space-y-4 mt-6">
          <Card className="border-green-200">
            <CardHeader className="bg-green-50">
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-green-600" />
                {t.whatsappIntegration} - Autochat API
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    {t.apiKey}
                  </Label>
                  <Input 
                    type="password"
                    value={settings.autochatApiKey}
                    onChange={(e) => setSettings({...settings, autochatApiKey: e.target.value})}
                    className="mt-2 font-mono text-sm"
                  />
                </div>

                <div>
                  <Label className="flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    {t.secretKey}
                  </Label>
                  <Input 
                    type="password"
                    value={settings.autochatSecretKey}
                    onChange={(e) => setSettings({...settings, autochatSecretKey: e.target.value})}
                    className="mt-2 font-mono text-sm"
                  />
                </div>

                <div>
                  <Label className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {t.businessPhone}
                  </Label>
                  <Input 
                    value={settings.businessPhone}
                    onChange={(e) => setSettings({...settings, businessPhone: e.target.value})}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="flex items-center gap-2">
                    <Webhook className="w-4 h-4" />
                    {t.webhookURL}
                  </Label>
                  <Input 
                    value={settings.webhookUrl}
                    onChange={(e) => setSettings({...settings, webhookUrl: e.target.value})}
                    className="mt-2"
                  />
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="mb-3">{t.messageTemplates}</h4>
                <div className="space-y-3">
                  {[
                    { id: 'payment', name: t.paymentFollowUp },
                    { id: 'proforma', name: t.proformaReminder },
                    { id: 'delivery', name: t.deliveryUpdate },
                  ].map((template) => (
                    <Card key={template.id}>
                      <CardContent className="pt-4">
                        <div className={`flex items-center justify-between mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <span className="text-sm">{template.name}</span>
                          <Button variant="ghost" size="sm">{t.edit}</Button>
                        </div>
                        <p className="text-xs text-gray-500">
                          {language === 'fa' ? 'متغیرها:' : language === 'ar' ? 'المتغيرات:' : 'Variables:'} 
                          {' '}<code>{'{{customer_name}}'}</code>, <code>{'{{invoice_number}}'}</code>, <code>{'{{due_date}}'}</code>
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700">
                <MessageSquare className="w-4 h-4 mr-2" />
                {language === 'fa' ? 'تست اتصال' : language === 'ar' ? 'اختبار الاتصال' : 'Test Connection'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Autochat Documentation */}
        <TabsContent value="docs" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#6A5ACD]" />
                {t.autochatDocs}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-[#F5F5F5] p-4 rounded-lg">
                <h4 className="mb-2">{t.apiEndpoints}</h4>
                <div className="space-y-2 font-mono text-sm">
                  <p><Badge variant="outline">POST</Badge> /api/v1/messages/send</p>
                  <p><Badge variant="outline">GET</Badge> /api/v1/messages/status</p>
                  <p><Badge variant="outline">POST</Badge> /api/v1/webhooks/register</p>
                </div>
              </div>

              <div className="bg-[#F5F5F5] p-4 rounded-lg">
                <h4 className="mb-2">{t.exampleRequest}</h4>
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-xs">
{`curl -X POST https://api.autochat.com/v1/messages/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "phone": "+989123456789",
    "message": "سلام {{customer_name}}، فاکتور {{invoice_number}} شما آماده است.",
    "template_id": "payment_reminder"
  }'`}
                </pre>
              </div>

              <div className="bg-[#F5F5F5] p-4 rounded-lg">
                <h4 className="mb-2">{t.rateLimits}</h4>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                  <li>{language === 'fa' ? '100 پیام در دقیقه' : language === 'ar' ? '100 رسالة في الدقيقة' : '100 messages per minute'}</li>
                  <li>{language === 'fa' ? '10,000 پیام در روز' : language === 'ar' ? '10,000 رسالة في اليوم' : '10,000 messages per day'}</li>
                </ul>
              </div>

              <div className="bg-[#F5F5F5] p-4 rounded-lg">
                <h4 className="mb-2">{t.errorCodes}</h4>
                <div className="space-y-2 text-sm">
                  <p><code className="bg-red-100 px-2 py-1 rounded">401</code> - Unauthorized (API Key invalid)</p>
                  <p><code className="bg-yellow-100 px-2 py-1 rounded">429</code> - Rate limit exceeded</p>
                  <p><code className="bg-red-100 px-2 py-1 rounded">500</code> - Server error</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Chrome Extension */}
        <TabsContent value="extension" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Chrome className="w-5 h-5 text-[#6A5ACD]" />
                {t.chromeExtension}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="mb-3">{t.tokenGeneration}</h4>
                <div className="flex gap-2">
                  <Input 
                    value="kb_ext_token_2024_abc123def456..."
                    disabled
                    className="font-mono text-sm"
                  />
                  <Button variant="outline">
                    {language === 'fa' ? 'تولید جدید' : language === 'ar' ? 'إنشاء جديد' : 'Generate New'}
                  </Button>
                </div>
              </div>

              <div className="bg-[#F5F5F5] p-4 rounded-lg">
                <h4 className="mb-2">{t.jsSnippet}</h4>
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-xs">
{`<script>
  const kebritchiAPI = {
    token: 'kb_ext_token_2024_abc123def456',
    baseUrl: 'https://api.kebritchi.com/v1',
    
    async createInvoice(data) {
      const response = await fetch(\`\${this.baseUrl}/invoices\`, {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + this.token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return response.json();
    }
  };
</script>`}
                </pre>
              </div>

              <div>
                <h4 className="mb-3">{t.permissionSettings}</h4>
                <div className="space-y-2">
                  {[
                    { name: language === 'fa' ? 'ایجاد فاکتور' : 'Create Invoice', enabled: true },
                    { name: language === 'fa' ? 'مشاهده موجودی' : 'View Inventory', enabled: true },
                    { name: language === 'fa' ? 'ارسال یادآوری' : 'Send Reminders', enabled: false },
                  ].map((perm, i) => (
                    <div key={i} className={`flex items-center justify-between p-3 bg-gray-50 rounded-lg ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span>{perm.name}</span>
                      <Switch checked={perm.enabled} />
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full bg-[#6A5ACD] hover:bg-[#5a4abd]">
                {t.save}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
