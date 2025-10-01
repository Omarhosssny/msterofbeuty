import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_garden_background_image_1b80e628.png";

interface HeroProps {
  onBookConsultation?: () => void;
}

export default function Hero({ onBookConsultation }: HeroProps) {
  const handleBooking = () => {
    console.log("Go to services clicked");
    onBookConsultation?.();
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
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
          <h6
            className="text-lg md:text-xl font-semibold mb-6 leading-relaxed tracking-wide text-gray-100"
            data-testid="text-hero-title"
          >
            <span
              className="inline-block"
              style={{
                color: "#ffffff", // لون أبيض واضح
                textShadow: "0 0 6px rgba(0,0,0,0.5)", // Glow خفيف
                animation: "fadeInUp 2s ease forwards",
              }}
            >
              شركه تنسيق حدائق بالمدينة المنورة متخصصون في تنسيق الحدائق العامة
              والمنزليه وفوق الاسطح توريد وتركيب العشب الصناعي والنجيله الطبيعي
              بجميع انواعها وتركيب شبكات الري العادي والاتوماتيك وتركيب العشب
              الجداري والتكسيات عمل مظلات نوافير شلالات
            </span>
            <br />
            <span
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold inline-block"
              style={{
                background:
                  "linear-gradient(90deg, #ff4d4d, #ffb347, #4fd1c5, #63b3ed, #fbb6ce)",
                backgroundSize: "800% 800%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation:
                  "pulseColor 3s ease-in-out infinite, bounce 1.5s infinite, gradientMove 6s ease infinite alternate",
                textShadow:
                  "0 0 20px rgba(255,255,255,0.8), 0 0 30px rgba(255,255,255,0.6)",
              }}
            >
              روائع الجمال
            </span>

            <style>
              {`
                @keyframes gradientMove {
                  0% { background-position: 0% 50%; }
                  50% { background-position: 100% 50%; }
                  100% { background-position: 0% 50%; }
                }

                @keyframes pulseColor {
                  0%, 100% { transform: scale(1); }
                  50% { transform: scale(1.2); }
                }

                @keyframes bounce {
                  0%, 100% { transform: translateY(0); }
                  50% { transform: translateY(-15px); }
                }

                @keyframes fadeInUp {
                  0% { opacity: 0; transform: translateY(25px); }
                  100% { opacity: 1; transform: translateY(0); }
                }
              `}
            </style>
          </h6>

          <p
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
            data-testid="text-hero-description"
          >
            نقدم خدمات تنسيق حدائق مبتكرة تضيف لمسة جمالية فريدة لمنزلك أو
            استراحتك
          </p>

         <div className="flex flex-col items-center">
  {/* زر الخدمات */}
  <div className="mb-12"> 
    <Button
      size="lg"
      className="gap-2 text-lg px-8 py-6 bg-turquoise hover:bg-turquoise/90 text-white shadow-lg"
      onClick={handleBooking}
      data-testid="button-book-consultation"
    >
      الخدمات
    </Button>
  </div>

  {/* اسم أبو فهد */}
  <h2
    className="mt-20 text-6xl md:text-8xl font-extrabold tracking-widest relative inline-block uppercase"
    style={{
      background:
        "linear-gradient(90deg, #ff4d4d, #ffb347, #4fd1c5, #63b3ed, #fbb6ce)",
      backgroundSize: "400% 400%",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      animation:
        "gradientMove 6s ease infinite, neonPulse 1.5s infinite alternate, bounce 2.5s infinite",
      textShadow:
        "0 0 15px #fff, 0 0 25px #ff4d4d, 0 0 35px #ffb347, 0 0 45px #4fd1c5",
    }}
  >
    ابو فهد
    <span className="absolute inset-0 block shine" />
  </h2>
</div>

<style>
  {`
    @keyframes gradientMove {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-12px); }
    }

    @keyframes neonPulse {
      0% { text-shadow: 0 0 10px #fff, 0 0 20px #ff4d4d, 0 0 30px #ffb347; }
      50% { text-shadow: 0 0 20px #fff, 0 0 30px #63b3ed, 0 0 40px #4fd1c5; }
      100% { text-shadow: 0 0 15px #fff, 0 0 25px #fbb6ce, 0 0 35px #ff4d4d; }
    }

    .shine {
      background: linear-gradient(
        120deg,
        transparent 0%,
        rgba(255, 255, 255, 0.9) 50%,
        transparent 100%
      );
      background-size: 200% 100%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shineMove 2.5s linear infinite;
    }

    @keyframes shineMove {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
  `}
</style>


        </motion.div>
      </div>
    </section>
  );
}
