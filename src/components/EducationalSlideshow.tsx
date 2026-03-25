import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, BookOpen, Users, Trophy, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const slides = [
  {
    icon: BookOpen,
    title: "Interactive Learning",
    description: "Experience hands-on education with our interactive article generator. Create comprehensive study materials tailored to your learning style.",
    color: "from-blue-500 to-purple-600"
  },
  {
    icon: Users,
    title: "Collaborative Study",
    description: "Join a community of learners. Share knowledge, exchange ideas, and grow together through collaborative educational experiences.",
    color: "from-green-500 to-teal-600"
  },
  {
    icon: Trophy,
    title: "Achievement Tracking",
    description: "Monitor your progress and celebrate milestones. Track your learning journey with detailed analytics and achievement badges.",
    color: "from-orange-500 to-red-600"
  },
  {
    icon: Target,
    title: "Personalized Goals",
    description: "Set custom learning objectives and follow structured pathways. Achieve your educational goals with personalized study plans.",
    color: "from-purple-500 to-pink-600"
  }
];

export const EducationalSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const currentSlideData = slides[currentSlide];
  const Icon = currentSlideData.icon;

  return (
    <section className="py-16 bg-gradient-subtle">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            <span className="text-gradient">Discover Learning</span> Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore powerful tools designed to enhance your educational journey
          </p>
        </div>

        <div className="relative">
          {/* Main Slide */}
          <Card className="card-elevated overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${currentSlideData.color} mb-6 self-start`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                    {currentSlideData.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {currentSlideData.description}
                  </p>
                </div>
                <div className="md:w-1/2 relative overflow-hidden">
                  <div className={`h-64 md:h-80 bg-gradient-to-br ${currentSlideData.color} flex items-center justify-center`}>
                    <Icon className="h-24 w-24 text-white/20" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                className="hover:bg-accent"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={nextSlide}
                className="hover:bg-accent"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Slide Indicators */}
            <div className="flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "bg-primary scale-125"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Play/Pause Control */}
            <Button
              variant="outline"
              onClick={() => setIsPlaying(!isPlaying)}
              className="hover:bg-accent"
            >
              {isPlaying ? "Pause" : "Play"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};