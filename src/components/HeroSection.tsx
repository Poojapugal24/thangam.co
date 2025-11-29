import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeToNextWednesday = () => {
      const now = new Date();
      const currentDay = now.getDay(); // 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday
      const currentHours = now.getHours();
      const currentMinutes = now.getMinutes();
      const currentSeconds = now.getSeconds();
      
      // Calculate days until next Wednesday
      let daysUntilWednesday = 3 - currentDay;
      if (daysUntilWednesday < 0) {
        daysUntilWednesday += 7;
      }
      
      // If it's Wednesday and before 9 AM, countdown to today 9 AM
      if (daysUntilWednesday === 0 && currentHours < 9) {
        daysUntilWednesday = 0;
      } else if (daysUntilWednesday === 0 && currentHours >= 9) {
        // If it's Wednesday and after 9 AM, countdown to next Wednesday
        daysUntilWednesday = 7;
      }
      
      // Calculate total milliseconds until next Wednesday 9:00:00 AM
      const targetDate = new Date();
      targetDate.setDate(now.getDate() + daysUntilWednesday);
      targetDate.setHours(9, 0, 0, 0); // 9:00:00 AM
      
      const timeDifference = targetDate.getTime() - now.getTime();
      
      if (timeDifference > 0) {
        const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
        
        return { days, hours, minutes, seconds };
      }
      
      // If we've passed the target, show zeros
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    const updateCountdown = () => {
      const newTime = calculateTimeToNextWednesday();
      setTimeLeft(newTime);
    };

    // Update immediately
    updateCountdown();
    
    // Update every second
    const interval = setInterval(updateCountdown, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-20 md:py-32 overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-8">
          <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base px-6 py-2 font-semibold shadow-lg animate-pulse">
            <Sparkles className="h-4 w-4 mr-2 inline" />
            Grand Opening Soon!
          </Badge>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-hero-foreground leading-tight">
            We're Opening Next Wednesday!
          </h2>

          <p className="text-xl md:text-2xl text-hero-foreground/95 max-w-3xl mx-auto">
            Your Trusted Electrical & Plumbing Partner
          </p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6 pt-8">
            {[
              { value: timeLeft.days, label: "Days" },
              { value: timeLeft.hours, label: "Hours" },
              { value: timeLeft.minutes, label: "Minutes" },
              { value: timeLeft.seconds, label: "Seconds" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-hero-foreground/10 backdrop-blur-sm border-2 border-hero-foreground/20 rounded-2xl p-6 md:p-8 min-w-[120px] md:min-w-[160px] hover:scale-105 transition-transform duration-300"
              >
                <div className="text-4xl md:text-6xl font-bold text-hero-foreground mb-2">
                  {item.value}
                </div>
                <div className="text-sm md:text-base text-hero-foreground/90 font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;