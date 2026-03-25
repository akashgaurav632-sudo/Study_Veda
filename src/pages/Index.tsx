import { HeroSection } from "@/components/HeroSection";
import { ArticleGenerator } from "@/components/ArticleGenerator";
import { EducationalSlideshow } from "@/components/EducationalSlideshow";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <EducationalSlideshow />
      <ArticleGenerator />
    </div>
  );
};

export default Index;