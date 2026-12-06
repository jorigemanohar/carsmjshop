import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Shield, Truck, FileText } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: CheckCircle,
      title: "Vehicle Inspection",
      description: "Professional inspection services to ensure vehicle quality and safety.",
    },
    {
      icon: Shield,
      title: "Warranty Options",
      description: "Extended warranty coverage for added peace of mind.",
    },
    {
      icon: Truck,
      title: "Delivery Service",
      description: "We can deliver your purchased vehicle right to your doorstep.",
    },
    {
      icon: FileText,
      title: "Documentation Help",
      description: "Assistance with all paperwork and title transfers.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <h1 className="text-4xl font-bold mb-8">Our Services</h1>
        
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Card key={index}>
              <CardHeader>
                <service.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
