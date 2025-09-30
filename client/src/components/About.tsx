import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const features = [
  'خبرة طويلة في مجال تنسيق الحدائق',
  'فريق عمل محترف ومدرب',
  'تصاميم عصرية ومبتكرة',
  'استخدام أفضل المواد والأدوات',
  'أسعار منافسة وعروض مميزة',
  'ضمان على جميع أعمالنا',
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-20 bg-muted/30" data-testid="section-about">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-about-title">
            من نحن
          </h2>
          
          <p className="text-lg text-foreground mb-8 leading-relaxed" data-testid="text-about-description">
            شركة <span className="font-bold text-primary">روائع الجمال</span> تقدم خدمات تنسيق حدائق في المدينة المنورة بأفكار عصرية وتصاميم إبداعية، مع فريق محترف وخبرة طويلة في مجال تنسيق الحدائق.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index, duration: 0.4 }}
                className="flex items-center gap-3 text-right"
                data-testid={`feature-${index}`}
              >
                <CheckCircle2 className="w-5 h-5 text-turquoise flex-shrink-0" />
                <span className="text-foreground">{feature}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
