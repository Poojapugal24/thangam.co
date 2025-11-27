import { Card } from "@/components/ui/card";

const FeaturedPartner = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-secondary-foreground">
          Featured Partner
        </h2>

        <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-background border-0 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="bg-destructive rounded-full w-32 h-32 flex items-center justify-center">
                <span className="text-4xl font-bold text-destructive-foreground">CRI</span>
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">
                சி.ஆர்.ஐ. பம்புகள்
              </h3>
              <p className="text-muted-foreground text-lg mb-6">
                Pumping trust... Worldwide.
              </p>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-service-maintenance-icon mb-1">
                    120+
                  </div>
                  <div className="text-muted-foreground">நாடுகளுக்கு மேல் விற்பனை</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-service-maintenance-icon mb-1">
                    9000+
                  </div>
                  <div className="text-muted-foreground">தயாரிப்புகள்</div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default FeaturedPartner;
