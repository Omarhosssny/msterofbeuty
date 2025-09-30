import { motion } from 'framer-motion';
import gallery1 from '@assets/generated_images/Gallery_project_image_1_10619d30.png';
import gallery2 from '@assets/generated_images/Gallery_project_image_2_6741fe0a.png';
import gallery3 from '@assets/generated_images/Gallery_project_image_3_1be746a0.png';
import gallery4 from '@assets/generated_images/Gallery_project_image_4_a8d05c2b.png';

const galleryImages = [
  { id: 1, src: gallery1, alt: 'مشروع حديقة فاخرة' },
  { id: 2, src: gallery2, alt: 'تنسيق حديقة منزلية' },
  { id: 3, src: gallery3, alt: 'نافورة زينة' },
  { id: 4, src: gallery4, alt: 'حديقة سطح عصرية' },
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
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 md:py-20" data-testid="section-gallery">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-gallery-title">
            معرض الصور
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            تصفح بعض من أعمالنا السابقة واستلهم أفكار لحديقتك
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {galleryImages.map((image) => (
            <motion.div
              key={image.id}
              variants={itemVariants}
              className="relative group overflow-hidden rounded-md shadow-md hover:shadow-xl transition-shadow"
              data-testid={`img-gallery-${image.id}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-semibold p-4">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
