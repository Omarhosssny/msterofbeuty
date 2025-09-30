import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/Hero_garden_background_image_1b80e628.png';

interface HeroProps {
  onBookConsultation?: () => void;
}

export default function Hero({ onBookConsultation }: HeroProps) {
  const handleBooking = () => {
    console.log('Book consultation clicked');
    onBookConsultation?.();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home"
      className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            data-testid="text-hero-title"
          >
            تنسيق حدائق المدينة المنورة
            <br />
            <span className="text-turquoise">روائع الجمال</span>
          </h1>
          
          <p 
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
            data-testid="text-hero-description"
          >
            نقدم خدمات تنسيق حدائق مبتكرة تضيف لمسة جمالية فريدة لمنزلك أو استراحتك
          </p>

          <Button
            size="lg"
            className="gap-2 text-lg px-8 py-6 bg-turquoise hover:bg-turquoise/90 text-white shadow-lg"
            onClick={handleBooking}
            data-testid="button-book-consultation"
          >
            احجز استشارتك الآن
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
