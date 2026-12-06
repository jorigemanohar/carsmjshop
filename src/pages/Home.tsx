import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Shield, TrendingUp, Users } from "lucide-react";
import heroImage from "@/assets/hero-cars.jpg";

const Home = () => {
  const featuredVehicles = [
    {
      id: 1,
      title: "2021 Honda Civic",
      price: "₹22,500",
      mileage: "35,000 miles",
      location: "vizag, AP",
      image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&h=300&fit=crop",
    },
    {
      id: 2,
      title: "2020 Toyota Camry",
      price: "₹24,800",
      mileage: "28,500 miles",
      location: "kurnoo;, ap",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop",
    },
    {
      id: 3,
      title: "2019 Ford F-150",
      price: "₹32,900",
      mileage: "45,000 miles",
      location: "nellore, ap",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/70" />
        </div>
        <div className="container relative z-10 animate-fade-in">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-accent text-accent-foreground">Trusted by 50,000+ Users</Badge>
            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
              Find Your Perfect Second-Hand Vehicle
            </h1>
            <p className="mb-8 text-xl text-muted-foreground">
              Browse thousands of verified listings. Buy and sell with confidence on the most trusted
              automotive marketplace.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/vehicles">
                <Button size="lg" variant="hero" className="text-lg">
                  <Search className="mr-2 h-5 w-5" />
                  Browse Vehicles
                </Button>
              </Link>
              <Link to="/sell">
                <Button size="lg" variant="outline" className="text-lg">
                  Sell Your Vehicle
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose AutoMarket?</h2>
            <p className="text-muted-foreground text-lg">
              The most trusted platform for buying and selling second-hand vehicles
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="bg-gradient-card border-none shadow-soft hover:shadow-hover transition-all">
              <CardHeader>
                <Shield className="h-12 w-12 mb-4 text-primary" />
                <CardTitle>Verified Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every vehicle is verified and inspected to ensure quality and authenticity.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-card border-none shadow-soft hover:shadow-hover transition-all">
              <CardHeader>
                <TrendingUp className="h-12 w-12 mb-4 text-primary" />
                <CardTitle>Best Prices</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Competitive pricing with transparent history and no hidden fees.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-card border-none shadow-soft hover:shadow-hover transition-all">
              <CardHeader>
                <Users className="h-12 w-12 mb-4 text-primary" />
                <CardTitle>Trusted Community</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Join thousands of satisfied buyers and sellers with verified reviews.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Vehicles</h2>
            <p className="text-muted-foreground text-lg">
              Handpicked selections from our premium inventory
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredVehicles.map((vehicle) => (
              <Card key={vehicle.id} className="overflow-hidden shadow-soft hover:shadow-hover transition-all group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                    Featured
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle>{vehicle.title}</CardTitle>
                  <p className="text-2xl font-bold text-primary">{vehicle.price}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <p>{vehicle.mileage}</p>
                    <p>{vehicle.location}</p>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to={`/vehicle/${vehicle.id}`} className="w-full">
                    <Button className="w-full">View Details</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/vehicles">
              <Button size="lg" variant="outline">
                View All Vehicles
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6 text-primary-foreground">
            Ready to Sell Your Vehicle?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            List your vehicle in minutes and reach thousands of potential buyers
          </p>
          <Link to="/sell">
            <Button size="lg" variant="secondary" className="text-lg">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
