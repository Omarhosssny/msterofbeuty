import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Phone, MessageCircle, Facebook, Instagram } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    toast({
      title: 'تم إرسال رسالتك بنجاح',
      description: 'سنتواصل معك في أقرب وقت ممكن',
    });

    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 md:py-20 bg-muted/30" data-testid="section-contact">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-contact-title">
            تواصل معنا
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            اتصل بنا عبر الرقم <span className="font-bold text-primary">0541679046</span> أو اترك لنا رسالة عبر النموذج
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    الاسم
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="أدخل اسمك"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    data-testid="input-name"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    رقم الجوال
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="05xxxxxxxx"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    data-testid="input-phone"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    الرسالة
                  </label>
                  <Textarea
                    id="message"
                    placeholder="اكتب رسالتك هنا..."
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    data-testid="input-message"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-turquoise hover:bg-turquoise/90 text-white"
                  data-testid="button-submit"
                >
                  إرسال الرسالة
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">معلومات التواصل</h3>
              
              <div className="space-y-4">
                <a 
                  href="tel:0541679046" 
                  className="flex items-center gap-3 p-4 rounded-md hover-elevate"
                  data-testid="link-phone"
                >
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">اتصل بنا</p>
                    <p className="font-semibold text-foreground">0541679046</p>
                  </div>
                </a>

                <a 
                  href="tel:0561172817" 
                  className="flex items-center gap-3 p-4 rounded-md hover-elevate"
                  data-testid="link-phone-alt"
                >
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">أو اتصل على</p>
                    <p className="font-semibold text-foreground">0561172817</p>
                  </div>
                </a>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">تابعنا على</h3>
              
              <div className="flex gap-4">
                <a
                  href="https://wa.me/966541679046"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-turquoise flex items-center justify-center hover-elevate"
                  data-testid="link-whatsapp"
                >
                  <MessageCircle className="w-6 h-6 text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-turquoise flex items-center justify-center hover-elevate"
                  data-testid="link-facebook"
                >
                  <Facebook className="w-6 h-6 text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-turquoise flex items-center justify-center hover-elevate"
                  data-testid="link-instagram"
                >
                  <Instagram className="w-6 h-6 text-white" />
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
