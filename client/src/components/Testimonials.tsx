import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Quote, Star } from 'lucide-react';
import avatar1 from '@assets/generated_images/Client_testimonial_avatar_1_543dfd3b.png';
import avatar2 from '@assets/generated_images/Client_testimonial_avatar_2_742899b2.png';
import avatar3 from '@assets/generated_images/Client_testimonial_avatar_3_b8124157.png';

const testimonials = [
  {
    id: 1,
    name: 'أحمد العتيبي',
    avatar: avatar1,
    rating: 5,
    text: 'خدمة ممتازة وتصميم رائع! حولوا حديقة منزلي إلى جنة خضراء',
  },
  {
    id: 2,
    name: 'فاطمة الأنصاري',
    avatar: avatar2,
    rating: 5,
    text: 'فريق محترف جداً، الأسعار معقولة والنتيجة فاقت التوقعات',
  },
  {
    id: 3,
    name: 'خالد المطيري',
    avatar: avatar3,
    rating: 5,
    text: 'أنصح الجميع بالتعامل معهم، دقة في المواعيد وجودة عالية',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Testimonials() {
  return (
    <section className="py-16 md:py-20" data-testid="section-testimonials">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-testimonials-title">
            آراء عملائنا
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نفخر بثقة عملائنا ورضاهم عن خدماتنا
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={itemVariants}>
              <Card className="p-6 h-full border-r-4 border-r-turquoise" data-testid={`card-testimonial-${testimonial.id}`}>
                <Quote className="w-8 h-8 text-turquoise mb-4" />
                
                <p className="text-foreground mb-6 leading-relaxed" data-testid={`text-testimonial-${testimonial.id}`}>
                  "{testimonial.text}"
                </p>

                <div className="flex items-center gap-3 mt-auto">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground" data-testid={`text-client-name-${testimonial.id}`}>
                      {testimonial.name}
                    </h4>
                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
