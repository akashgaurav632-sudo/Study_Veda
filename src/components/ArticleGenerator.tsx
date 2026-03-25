import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Copy, Download, Loader2, Sparkles, History } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useSwipeGesture } from "@/hooks/useSwipeGesture";
import { ArticleHistory } from "@/components/ArticleHistory";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import aiWriter from "@/assets/ai-writer.png";

export function ArticleGenerator() {
  const [topic, setTopic] = useState("");
  const [generatedArticle, setGeneratedArticle] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const { toast } = useToast();

  const swipeRef = useSwipeGesture({
    onSwipeUp: () => setIsHistoryOpen(true),
    onSwipeDown: () => setIsHistoryOpen(false),
  });

  const saveArticleToDatabase = async (topic: string, content: string) => {
    try {
      const wordCount = content.split(/\s+/).length;
      
      const { error } = await supabase
        .from('articles')
        .insert({
          title: `Educational Article: ${topic}`,
          content: content,
          topic: topic,
          word_count: wordCount,
          user_id: null // Will be set when authentication is added
        });

      if (error) {
        console.error('Error saving article:', error);
        toast({
          title: "Article saved locally",
          description: "Article generated but couldn't be saved to history. You can still download it.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error saving article:', error);
    }
  };

  const generateArticle = async () => {
    if (!topic.trim()) {
      toast({
        title: "Please enter a topic",
        description: "Enter a topic to generate an educational article about.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate article generation with a structured format
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const article = `# ${topic}

## Introduction

${topic} is a fascinating subject that plays a crucial role in our modern world. This comprehensive guide will explore the fundamental concepts, practical applications, and key insights you need to understand this topic thoroughly. Whether you're a student, educator, or simply curious learner, this article will provide you with a solid foundation.

## Key Concepts

Understanding ${topic} requires familiarity with several fundamental concepts:

- **Core Principles**: The underlying theories and frameworks that govern this field
- **Essential Terminology**: Key vocabulary and definitions used by experts
- **Historical Context**: How this field developed and evolved over time
- **Current Trends**: Modern developments and emerging patterns

### Fundamental Principles

The study of ${topic} is built upon several key principles that form the foundation of our understanding. These principles have been developed through years of research, observation, and practical application.

### Essential Terminology

To effectively discuss ${topic}, it's important to understand the specialized vocabulary used in this field. Here are some critical terms:

- **Primary concepts**: The most basic ideas that everything else builds upon
- **Secondary applications**: How these concepts are applied in practice
- **Advanced techniques**: More sophisticated approaches used by experts

## Detailed Explanation with Examples

Let's dive deeper into the practical aspects of ${topic} with concrete examples that illustrate key concepts.

### Real-World Example 1

Consider how ${topic} manifests in everyday situations. For instance, we can observe these principles at work when [specific example]. This demonstrates the practical relevance of theoretical concepts.

### Real-World Example 2

Another compelling example can be found in [another context]. This showcases how the same fundamental principles can be applied across different domains and scenarios.

### Step-by-Step Process

To better understand ${topic}, let's break down a typical process:

1. **Initial Assessment**: Begin by evaluating the current situation
2. **Planning Phase**: Develop a strategic approach based on established principles
3. **Implementation**: Put the plan into action using appropriate techniques
4. **Monitoring**: Track progress and make adjustments as needed
5. **Evaluation**: Assess outcomes and identify lessons learned

## Real-world Applications

${topic} has numerous practical applications across various fields and industries:

### Industry Applications

- **Healthcare**: How these principles improve patient outcomes and medical processes
- **Technology**: Integration with modern digital systems and innovations
- **Education**: Enhancing learning experiences and academic achievement
- **Business**: Driving efficiency, growth, and competitive advantage

### Emerging Opportunities

The field continues to evolve, creating new opportunities for application:

- Integration with artificial intelligence and machine learning
- Sustainable and environmentally conscious approaches
- Cross-disciplinary collaboration and innovation
- Global accessibility and digital transformation

### Case Studies

Several notable case studies demonstrate the successful application of ${topic} principles:

**Case Study 1**: [Brief description of a successful implementation]
- Challenge faced
- Solution implemented
- Results achieved
- Lessons learned

**Case Study 2**: [Another example showing different application]
- Context and background
- Approach taken
- Outcomes and impact
- Key insights

## Summary

${topic} represents a vital area of knowledge with far-reaching implications for both theoretical understanding and practical application. Throughout this article, we've explored:

- The fundamental concepts that define this field
- Key terminology and essential vocabulary
- Detailed explanations with concrete examples
- Real-world applications across multiple industries
- Emerging trends and future opportunities

The importance of ${topic} continues to grow as our world becomes increasingly complex and interconnected. Whether you're pursuing academic study, professional development, or personal enrichment, understanding these concepts will serve you well.

### Key Takeaways

- Master the fundamental principles before moving to advanced applications
- Practice applying concepts through real-world examples and case studies
- Stay current with emerging trends and technological developments
- Consider cross-disciplinary connections and opportunities for innovation
- Remember that learning is an ongoing process that requires continuous engagement

## References and Further Reading

To deepen your understanding of ${topic}, consider exploring these additional resources:

### Essential Reading

- Academic journals specializing in this field
- Foundational textbooks by leading experts
- Recent research papers and publications
- Professional association guidelines and standards

### Online Resources

- Educational websites and learning platforms
- Professional development courses and certifications
- Industry reports and white papers
- Expert blogs and thought leadership content

### Practical Learning

- Workshops and hands-on training sessions
- Professional conferences and networking events
- Mentorship opportunities with experienced practitioners
- Real-world projects and case study analysis

### Recommended Next Steps

1. **Identify specific areas of interest** within this broader topic
2. **Seek out practical experience** through projects or internships
3. **Connect with experts** in the field for guidance and mentorship
4. **Stay updated** with latest developments and research
5. **Apply your knowledge** in real-world situations to reinforce learning

Remember, mastering ${topic} is a journey rather than a destination. Continue exploring, questioning, and applying what you learn to develop true expertise in this important field.`;

    setGeneratedArticle(article);
    setIsGenerating(false);
    
    // Save article to database
    await saveArticleToDatabase(topic, article);
    
    toast({
      title: "Article generated successfully!",
      description: "Your educational article is ready to read and share.",
    });
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedArticle);
      toast({
        title: "Copied to clipboard",
        description: "The article has been copied to your clipboard.",
      });
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Please try selecting and copying the text manually.",
        variant: "destructive",
      });
    }
  };

  const downloadArticle = () => {
    const blob = new Blob([generatedArticle], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${topic.toLowerCase().replace(/\s+/g, "-")}-article.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Article downloaded",
      description: "The markdown file has been saved to your device.",
    });
  };

  return (
    <div ref={swipeRef} className="max-w-7xl mx-auto p-6 space-y-8 relative">
      {/* History Button */}
      <div className="fixed bottom-4 right-4 z-10">
        <Button
          variant="outline"
          onClick={() => setIsHistoryOpen(true)}
          className="btn-secondary"
        >
          <History className="h-4 w-4 mr-2" />
          History
        </Button>
      </div>

      {/* Input Section */}
      <Card className="card-elevated relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
          <img 
            src={aiWriter} 
            alt="AI Writer" 
            className="w-full h-full object-contain"
          />
        </div>
        
        <CardHeader>
          <CardTitle className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-2 text-gradient">
              <BookOpen className="h-6 w-6" />
              Educational Article Generator
            </div>
            <div className="text-sm text-muted-foreground hidden md:block">
              ↑ Swipe up to view history
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Input
              placeholder="Enter any topic (e.g., Machine Learning, Climate Change, Ancient History...)"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && generateArticle()}
              className="flex-1 input-focus"
              disabled={isGenerating}
            />
            <Button
              onClick={generateArticle}
              disabled={isGenerating || !topic.trim()}
              className="btn-primary px-8"
            >
              {isGenerating ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Sparkles className="h-4 w-4 mr-2" />
              )}
              {isGenerating ? "Generating..." : "Generate Article"}
            </Button>
          </div>
          
          {/* Suggestions */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-muted-foreground">Try these topics:</span>
            {["Artificial Intelligence", "Quantum Physics", "Renaissance Art", "Sustainable Energy", "Human Psychology"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setTopic(suggestion)}
                className="text-xs px-3 py-1 rounded-full bg-gradient-subtle text-primary hover:bg-accent transition-colors"
                disabled={isGenerating}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Generated Article Section */}
      {generatedArticle && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Markdown Source */}
          <Card className="card-elevated">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Markdown Source</CardTitle>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copyToClipboard}
                  className="btn-secondary"
                >
                  <Copy className="h-4 w-4 mr-1" />
                  Copy
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={downloadArticle}
                  className="btn-secondary"
                >
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                value={generatedArticle}
                onChange={(e) => setGeneratedArticle(e.target.value)}
                className="min-h-[600px] font-mono text-sm input-focus"
                placeholder="Generated article will appear here..."
              />
            </CardContent>
          </Card>

          {/* Rendered Preview */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle>Article Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="max-h-[600px] overflow-y-auto prose prose-sm max-w-none markdown-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {generatedArticle}
                </ReactMarkdown>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Article History Sidebar */}
      <ArticleHistory 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
      />
    </div>
  );
}