import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { History, Calendar, FileText, Trash2, X } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import knowledgeLibrary from "@/assets/knowledge-library.jpg";

interface Article {
  id: string;
  title: string;
  content: string;
  topic: string;
  word_count: number;
  created_at: string;
}

interface ArticleHistoryProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ArticleHistory({ isOpen, onClose }: ArticleHistoryProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      fetchArticles();
    }
  }, [isOpen]);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        toast({
          title: "Error loading history",
          description: "Authentication required. Please log in to view your article history.",
          variant: "destructive",
        });
        return;
      }

      setArticles(data || []);
    } catch (error) {
      console.error('Error fetching articles:', error);
      toast({
        title: "Error loading history",
        description: "Failed to load article history.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      const { error } = await supabase
        .from('articles')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setArticles(articles.filter(article => article.id !== id));
      setSelectedArticle(null);
      
      toast({
        title: "Article deleted",
        description: "The article has been removed from your history.",
      });
    } catch (error) {
      toast({
        title: "Error deleting article",
        description: "Failed to delete the article.",
        variant: "destructive",
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 animate-fade-in">
      <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-background border-t shadow-2xl animate-slide-in-right relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${knowledgeLibrary})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/70" />
        
        <div className="h-full flex flex-col relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center gap-3">
              <History className="h-6 w-6 text-primary" />
              <div>
                <h2 className="text-2xl font-bold text-gradient">Article History</h2>
                <p className="text-sm text-muted-foreground">
                  {articles.length} article{articles.length !== 1 ? 's' : ''} generated
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex-1 flex">
            {/* Articles List */}
            <div className="w-1/3 border-r">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-3">
                  {loading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="animate-pulse text-muted-foreground">Loading articles...</div>
                    </div>
                  ) : articles.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No articles generated yet</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Generate your first article to see it here!
                      </p>
                    </div>
                  ) : (
                    articles.map((article) => (
                      <Card
                        key={article.id}
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          selectedArticle?.id === article.id ? 'ring-2 ring-primary' : ''
                        }`}
                        onClick={() => setSelectedArticle(article)}
                      >
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-sm truncate flex-1">
                              {article.topic || 'Untitled Article'}
                            </h3>
                            <Badge variant="secondary" className="text-xs ml-2">
                              {article.word_count} words
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {formatDistanceToNow(new Date(article.created_at), { addSuffix: true })}
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </ScrollArea>
            </div>

            {/* Article Preview */}
            <div className="flex-1">
              {selectedArticle ? (
                <div className="h-full flex flex-col">
                  <div className="p-4 border-b flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg">{selectedArticle.topic}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <span>{selectedArticle.word_count} words</span>
                        <span>
                          {formatDistanceToNow(new Date(selectedArticle.created_at), { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteArticle(selectedArticle.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                  <ScrollArea className="h-[300px]">
                    <div className="p-4">
                      <div className="prose prose-sm max-w-none markdown-content">
                        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                          {selectedArticle.content}
                        </pre>
                      </div>
                    </div>
                  </ScrollArea>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <div className="text-center">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Select an article to view its content</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}