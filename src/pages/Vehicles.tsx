import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";

const Vehicles = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const vehicles = [
    {
      id: 1,
      title: "2021 Honda Civic",
      price: "₹22,500",
      year: 2021,
      mileage: "35,000 miles",
      location: "ATP, AP",
      condition: "Excellent",
      image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&h=300&fit=crop",
    },
    {
      id: 2,
      title: "2020 Toyota Camry",
      price: "₹24,800",
      year: 2020,
      mileage: "28,500 miles",
      location: "BHOPAL, MP",
      condition: "Excellent",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop",
    },
    {
      id: 3,
      title: "2019 Ford F-150",
      price: "₹32,900",
      year: 2019,
      mileage: "45,000 miles",
      location: "nellore, ap",
      condition: "Very Good",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop",
    },
    {
      id: 4,
      title: "2018 BMW 3 Series",
      price: "₹28,500",
      year: 2018,
      mileage: "52,000 miles",
      location: "hyd, TS",
      condition: "Good",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
    },
    {
      id: 5,
      title: "2022 Tesla Model 3",
      price: "₹42,000",
      year: 2022,
      mileage: "15,000 miles",
      location: "chennai, TN",
      condition: "Like New",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
    },
    {
      id: 6,
      title: "2020 Jeep Wrangler",
      price: "₹35,500",
      year: 2020,
      mileage: "38,000 miles",
      location: "guntur,AP",
      condition: "Excellent",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Browse Vehicles</h1>
          <p className="text-muted-foreground text-lg">
            Find your perfect second-hand vehicle from our verified listings
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8 shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5" />
              Filter & Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by make, model, or keyword..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-20000">$0 - $20,000</SelectItem>
                  <SelectItem value="20000-30000">$20,000 - $30,000</SelectItem>
                  <SelectItem value="30000-40000">$30,000 - $40,000</SelectItem>
                  <SelectItem value="40000+">$40,000+</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2021">2021</SelectItem>
                  <SelectItem value="2020">2020</SelectItem>
                  <SelectItem value="2019">2019</SelectItem>
                  <SelectItem value="older">Older</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{vehicles.length}</span> vehicles
          </p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => (
            <Card
              key={vehicle.id}
              className="overflow-hidden shadow-soft hover:shadow-hover transition-all group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-card text-card-foreground">
                  {vehicle.year}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{vehicle.title}</CardTitle>
                <p className="text-2xl font-bold text-primary">{vehicle.price}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mileage:</span>
                    <span className="font-medium">{vehicle.mileage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Condition:</span>
                    <Badge variant="secondary">{vehicle.condition}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium">{vehicle.location}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Link to={`/vehicle/${vehicle.id}`} className="flex-1">
                  <Button className="w-full">View Details</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Vehicles;
