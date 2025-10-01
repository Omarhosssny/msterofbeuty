import { Phone, Mail } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'services', label: 'خدماتنا' },
    { id: 'gallery', label: 'معرض الصور' },
    { id: 'about', label: 'من نحن' },
    { id: 'contact', label: 'تواصل معنا' },
  ];

  const handleLinkClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-foreground text-background py-12" data-testid="footer">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-turquoise">روائع الجمال</h3>
            <p className="text-background/80 mb-4">
              شركة متخصصة في تنسيق الحدائق بالمدينة المنورة، نقدم أفضل الخدمات بجودة عالية وأسعار منافسة
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="text-background/80 hover:text-turquoise transition-colors"
                    data-testid={`link-footer-${link.id}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">تواصل معنا</h4>
            <div className="space-y-3">
              <a 
                href="tel:0541679046" 
                className="flex items-center gap-2 text-background/80 hover:text-turquoise transition-colors"
                data-testid="link-footer-phone"
              >
                <Phone className="w-5 h-5" />
                <span>0541679046</span>
              </a>
              <a 
                href="tel:0541679046" 
                className="flex items-center gap-2 text-background/80 hover:text-turquoise transition-colors"
                data-testid="link-footer-phone-alt"
              >
                <Phone className="w-5 h-5" />
                <span>0541679046</span>
              </a>
              <div className="flex items-center gap-2 text-background/80">
                <Mail className="w-5 h-5" />
                <span>info@rawaealjamal.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/60" data-testid="text-copyright">
            © 2025 روائع الجمال - جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
}
