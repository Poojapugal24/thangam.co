import { Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section className="py-20 bg-green-900 text-footer-foreground">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
          Visit Us
        </h2>

        <p className="text-center text-lg mb-12 max-w-3xl mx-auto">
          ஓமலூர் to மேச்சேரி மெயின் ரோடு, தேவாஸ் காம்ப்ளக்ஸ்,
          பஞ்சுகாளிப்பட்டி, ஓமலூர், சேலம் - 636 455
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <Button
            asChild
            size="lg"
            className="bg-service-electrical-icon hover:bg-service-electrical-icon/90 text-white"
          >
            <a href="tel:9443276299">
              <Phone className="h-5 w-5 mr-2" />
              94432 76299
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            className="bg-service-electrical-icon hover:bg-service-electrical-icon/90 text-white"
          >
            <a href="tel:9942676299">
              <Phone className="h-5 w-5 mr-2" />
              99426 76299
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            className="bg-service-electrical-icon hover:bg-service-electrical-icon/90 text-white"
          >
            <a href="tel:7373108934">
              <Phone className="h-5 w-5 mr-2" />
              7373108934
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white"
          >
            <a href="mailto:thangamco19@gmail.com">
              <Mail className="h-5 w-5 mr-2" />
              Email Us
            </a>
          </Button>
        </div>

        <div className="text-center border-t border-footer-foreground/20 pt-8">
          <p className="text-footer-foreground/80">
            © 2025 தங்கம் & கோ. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;