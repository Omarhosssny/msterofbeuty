import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

// --- استيراد الصور من مجلد assets ---
import gardenDesignImg from '@assets/generated_images/garden_design.jpg';
import naturalGrassImg from '@assets/generated_images/natural_grass.jpg';
import irrigationImg from '@assets/generated_images/irrigation.jpg';
import wallGrassImg from '@assets/generated_images/wall_grass.jpg';
import canopyImg from '@assets/generated_images/canopy.jpeg';
import fountainWaterfallImg from '@assets/generated_images/fountain_waterfall.jpeg';
import waterfallImg from '@assets/generated_images/waterfall.jpeg';
import stoneDecorImg from '@assets/generated_images/stone_decor.jpg';
import treeTrimImg from '@assets/generated_images/tree_trim.jpeg';
import plantBedsImg from '@assets/generated_images/plant_beds.jpg';




// --- الخدمات ---
const services = [
  { id: 1, title: 'تنسيق وتصميم الحدائق', description: 'تصاميم عصرية ومبتكرة تناسب جميع المساحات', image: gardenDesignImg },
  { id: 2, title: 'تركيب العشب الصناعي والطبيعي', description: 'عشب عالي الجودة بأسعار منافسة', image: naturalGrassImg },
  { id: 3, title: 'شبكات الري (يدوي + أوتوماتيكي)', description: 'أنظمة ري حديثة توفر الماء والوقت', image: irrigationImg },
  { id: 4, title: 'العشب الجداري المعلق', description: 'جدران خضراء تضيف جمالاً فريداً', image: wallGrassImg },
  { id: 5, title: 'المظلات والخيام', description: 'مظلات عصرية لحماية من الشمس', image: canopyImg },
  { id: 6, title: 'النوافير والشلالات', description: 'لمسات مائية تضفي هدوء وجمال', image: fountainWaterfallImg },
  { id: 7, title: 'تصميم شلالات بالمدينة المنورة', description: 'تصميم شلالات مميزة تضفي جمالاً على الحدائق', image: waterfallImg },
  { id: 8, title: 'ديكورات حجرية بالمدينة المنورة', description: 'ديكورات حجرية تضيف لمسة فنية وطبيعية', image: stoneDecorImg },
  { id: 9, title: 'قص وتزيين الأشجار بالمدينة المنورة', description: 'خدمة قص وتزيين الأشجار بأسلوب محترف', image: treeTrimImg },
  { id: 10, title: 'أحواض زراعية بالمدينة المنورة', description: 'أحواض زراعية لتنظيم النباتات بطريقة جميلة', image: plantBedsImg },
];

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// --- Component ---
export default function Services() {
  return (
    <section id="services" className="py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* عنوان الخدمات */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">خدماتنا</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نقدم مجموعة شاملة من خدمات تنسيق الحدائق بأعلى معايير الجودة
          </p>
        </motion.div>

        {/* البطاقات */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={itemVariants}>
              <Card className="overflow-hidden hover:shadow-xl h-full transition-all duration-300">
                {/* الصورة */}
                <div className="relative h-48 overflow-hidden bg-gray-200 flex items-center justify-center">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                </div>
                {/* النصوص */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
