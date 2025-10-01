import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Phone, MessageCircle, Facebook, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 md:py-20 bg-muted/30"
      data-testid="section-contact"
    >
      <div className="container mx-auto px-4">
        {/* العنوان */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            data-testid="text-contact-title"
          >
            تواصل معنا
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            اتصل بنا عبر الرقم{" "}
            <span className="font-bold text-primary">0541679046</span>  
             أو راسلنا عبر واتساب
          </p>
        </motion.div>

        {/* معلومات التواصل + السوشيال */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* معلومات التواصل */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">
                معلومات التواصل
              </h3>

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
              </div>
            </Card>

            {/* تابعنا */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">
                 راسلنا
              </h3>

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
                
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
