import { Zap, Droplets, Wrench, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import electricalWork from "@/assets/electrical-work.jpg";
import plumbingWork from "@/assets/plumbing-work.jpg";
import maintenanceWork from "@/assets/maintenance-work.jpg";
import securitySystems from "@/assets/security-systems.jpg";

const services = [
  {
    icon: Zap,
    title: "Electrical Works",
    description: "Complete electrical installations, wiring, and maintenance services",
    bgColor: "bg-service-electrical",
    iconColor: "text-service-electrical-icon",
    image: electricalWork,
  },
  {
    icon: Droplets,
    title: "Plumbing Services",
    description: "Professional plumbing solutions and water pump installations",
    bgColor: "bg-service-plumbing",
    iconColor: "text-service-plumbing-icon",
    image: plumbingWork,
  },
  {
    icon: Wrench,
    title: "Maintenance",
    description: "Regular maintenance and repair services for all systems",
    bgColor: "bg-service-maintenance",
    iconColor: "text-service-maintenance-icon",
    image: maintenanceWork,
  },
  {
    icon: Shield,
    title: "Safety Systems",
    description: "CCTV, UPS, and security system installations",
    bgColor: "bg-service-safety",
    iconColor: "text-service-safety-icon",
    image: securitySystems,
  },
];

const ServicesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-0 overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 ${service.bgColor} opacity-60`}></div>
                <div className={`absolute top-4 left-4 ${service.iconColor}`}>
                  <div className="bg-background/90 rounded-full p-3 w-fit">
                    <service.icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
              <div className={`${service.bgColor} p-6`}>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
