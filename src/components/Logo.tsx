import { BookOpen } from "lucide-react";

export const Logo = () => {
  return (
    <div className="flex items-center space-x-3">
      <div className="p-2 rounded-lg bg-gradient-to-br from-golden to-golden-dark shadow-lg">
        <BookOpen className="h-8 w-8 text-white" />
      </div>
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-golden to-golden-dark bg-clip-text text-transparent">
          StudyVeda
        </h1>
        <p className="text-xs text-muted-foreground">Educational Excellence</p>
      </div>
    </div>
  );
};