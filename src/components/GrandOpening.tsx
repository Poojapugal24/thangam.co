import { Sparkles } from "lucide-react";

const GrandOpening = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-hero to-destructive text-hero-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Sparkles className="h-8 w-8 animate-pulse" />
          <h2 className="text-4xl md:text-6xl font-bold">
            Grand Opening Soon!
          </h2>
          <Sparkles className="h-8 w-8 animate-pulse" />
        </div>
        
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xl md:text-2xl font-semibold italic">
            "Excellence is not a destination, it is a continuous journey that never ends."
          </p>
          
          <div className="h-1 w-24 bg-secondary mx-auto rounded-full"></div>
          
          <p className="text-lg md:text-xl font-medium">
            Bringing you world-class electrical solutions and trusted CRI pump installations
          </p>
          
          <div className="pt-4">
            <p className="text-2xl md:text-3xl font-bold text-secondary animate-pulse">
              Coming Soon to Serve You Better!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrandOpening;
