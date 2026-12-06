import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, MapPin, Calendar, Gauge, Star, MessageCircle, Phone } from "lucide-react";

const VehicleDetail = () => {
  const { id } = useParams();

  // Mock data - would come from API
  const vehicle = {
    id: id,
    title: "2021 Honda Civic",
    price: "₹22,500",
    year: 2021,
    make: "Honda",
    model: "Civic",
    mileage: "35,000 miles",
    location: "NLR, AP",
    condition: "Excellent",
    transmission: "Automatic",
    fuelType: "Gasoline",
    bodyType: "Sedan",
    color: "Silver",
    vin: "1HGBH41JXMN109186",
    description:
      "Well-maintained 2021 Honda Civic in excellent condition. Single owner, all service records available. Features include backup camera, lane departure warning, adaptive cruise control, and premium audio system. This vehicle has been garage kept and has never been in an accident.",
    features: [
      "Backup Camera",
      "Lane Departure Warning",
      "Adaptive Cruise Control",
      "Premium Audio System",
      "Bluetooth Connectivity",
      "Apple CarPlay",
      "Android Auto",
      "Heated Seats",
      "Sunroof",
      "Alloy Wheels",
    ],
    images: [
      "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop",
    ],
    seller: {
      name: "Kishan",
      rating: 4.8,
      reviewCount: 24,
      memberSince: "2020",
    },
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        <Link to="/vehicles">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Listings
          </Button>
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="overflow-hidden shadow-soft">
              <div className="relative h-[400px]">
                <img
                  src={vehicle.images[0]}
                  alt={vehicle.title}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                  {vehicle.condition}
                </Badge>
              </div>
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-2">
                  {vehicle.images.slice(1).map((img, idx) => (
                    <div key={idx} className="relative h-24 rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                      <img src={img} alt={`View ${idx + 2}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <Card className="shadow-soft">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl mb-2">{vehicle.title}</CardTitle>
                    <p className="text-3xl font-bold text-primary">{vehicle.price}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Key Specs */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Year</p>
                      <p className="font-semibold">{vehicle.year}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Mileage</p>
                      <p className="font-semibold">{vehicle.mileage}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold">{vehicle.location}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Transmission</p>
                    <p className="font-semibold">{vehicle.transmission}</p>
                  </div>
                </div>

                <Separator />

                {/* Description */}
                <div>
                  <h3 className="text-xl font-semibold mb-3">Description</h3>
                  <p className="text-muted-foreground leading-relaxed">{vehicle.description}</p>
                </div>

                <Separator />

                {/* Vehicle Details */}
                <div>
                  <h3 className="text-xl font-semibold mb-3">Vehicle Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Body Type</p>
                      <p className="font-medium">{vehicle.bodyType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Fuel Type</p>
                      <p className="font-medium">{vehicle.fuelType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Color</p>
                      <p className="font-medium">{vehicle.color}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">VIN</p>
                      <p className="font-medium text-xs">{vehicle.vin}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Features */}
                <div>
                  <h3 className="text-xl font-semibold mb-3">Features & Options</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {vehicle.features.map((feature, idx) => (
                      <Badge key={idx} variant="secondary" className="justify-start">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Seller */}
            <Card className="shadow-soft sticky top-24">
              <CardHeader>
                <CardTitle>Contact Seller</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-lg font-semibold text-primary">
                      {vehicle.seller.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{vehicle.seller.name}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="h-3 w-3 fill-accent text-accent" />
                      <span>{vehicle.seller.rating}</span>
                      <span>({vehicle.seller.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Button className="w-full" size="lg">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Seller
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground text-center">
                  Member since {vehicle.seller.memberSince}
                </p>
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-base">Safety Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• Meet in a public place</li>
                  <li>• Inspect vehicle thoroughly</li>
                  <li>• Get a vehicle history report</li>
                  <li>• Never wire money in advance</li>
                  <li>• Test drive before purchase</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;
