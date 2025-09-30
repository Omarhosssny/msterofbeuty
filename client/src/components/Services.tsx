import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Sprout, Droplets, TreePine, Tent, Waves, Flower2 } from 'lucide-react';
import gardenDesignImg from '@assets/generated_images/Garden_design_service_image_53629685.png';
import grassImg from '@assets/generated_images/Artificial_grass_service_image_251b3678.png';
import irrigationImg from '@assets/generated_images/Irrigation_system_service_image_d5cafba9.png';
import wallGardenImg from '@assets/generated_images/Vertical_garden_service_image_ca83b5ce.png';
import canopyImg from '@assets/generated_images/Canopy_tent_service_image_892c0018.png';
import fountainImg from '@assets/generated_images/Fountain_waterfall_service_image_6ae8f7e1.png';

const services = [
  {
    id: 1,
    icon: Sprout,
    title: 'تنسيق وتصميم الحدائق',
    description: 'تصاميم عصرية ومبتكرة تناسب جميع المساحات',
    image: gardenDesignImg,
  },
  {
    id: 2,
    icon: Flower2,
    title: 'تركيب العشب الصناعي والطبيعي',
    description: 'عشب عالي الجودة بأسعار منافسة',
    image: grassImg,
  },
  {
    id: 3,
    icon: Droplets,
    title: 'شبكات الري (يدوي + أوتوماتيكي)',
    description: 'أنظمة ري حديثة توفر الماء والوقت',
    image: irrigationImg,
  },
  {
    id: 4,
    icon: TreePine,
    title: 'العشب الجداري المعلق',
    description: 'جدران خضراء تضيف جمالاً فريداً',
    image: wallGardenImg,
  },
  {
    id: 5,
    icon: Tent,
    title: 'المظلات والخيام',
    description: 'مظلات عصرية لحماية من الشمس',
    image: canopyImg,
  },
  {
    id: 6,
    icon: Waves,
    title: 'النوافير والشلالات',
    description: 'لمسات مائية تضفي هدوء وجمال',
    image: fountainImg,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-20 bg-muted/30" data-testid="section-services">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-services-title">
            خدماتنا
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نقدم مجموعة شاملة من خدمات تنسيق الحدائق بأعلى معايير الجودة
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div key={service.id} variants={itemVariants}>
                <Card className="overflow-hidden hover-elevate h-full" data-testid={`card-service-${service.id}`}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-turquoise flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary mb-2" data-testid={`text-service-title-${service.id}`}>
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground" data-testid={`text-service-desc-${service.id}`}>
                      {service.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
