import { BookOpen, PenTool, Lightbulb } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";
import heroBanner from "@/assets/hero-banner.jpg";
import educationPattern from "@/assets/education-pattern.png";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./Logo";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-screen">
      {/* Multiple Background Layers */}
      <div className="absolute inset-0">
        {/* Primary hero image */}
        <img
          src={heroBanner}
          alt="Students studying with modern technology"
          className="w-full h-full object-cover opacity-20"
        />
        {/* Pattern overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `url(${educationPattern})` }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-primary/10" />
        <div className="absolute inset-0 bg-gradient-subtle opacity-60" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="absolute top-0 left-0">
          <Logo />
        </div>
        <div className="absolute top-0 right-0">
          <ThemeToggle />
        </div>
        
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold font-heading">
              <span className="text-gradient">Educational</span>
              <br />
              <span className="text-foreground">Article Generator</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Transform any topic into a comprehensive, well-structured educational article. 
              Perfect for students, educators, and curious learners seeking quality content.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-3 p-6 rounded-xl bg-gradient-card border border-border/50">
              <div className="p-3 rounded-full bg-gradient-primary">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg">Structured Learning</h3>
              <p className="text-sm text-muted-foreground text-center">
                Every article follows proven educational frameworks with clear sections and examples.
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-3 p-6 rounded-xl bg-gradient-card border border-border/50">
              <div className="p-3 rounded-full bg-gradient-primary">
                <PenTool className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg">Markdown Ready</h3>
              <p className="text-sm text-muted-foreground text-center">
                Generate content in Markdown format, perfect for documentation and publishing.
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-3 p-6 rounded-xl bg-gradient-card border border-border/50">
              <div className="p-3 rounded-full bg-gradient-primary">
                <Lightbulb className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg">Comprehensive Coverage</h3>
              <p className="text-sm text-muted-foreground text-center">
                Include key concepts, examples, applications, and references for thorough understanding.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}