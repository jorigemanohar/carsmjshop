import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User, Settings, Car, Heart, Star } from "lucide-react";
const Profile = () => {
  const userListings = [{
    id: 1,
    title: "2021 Honda Civic",
    price: "₹22,500",
    status: "Active",
    views: 245,
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=200&h=150&fit=crop"
  }, {
    id: 2,
    title: "2019 Toyota Camry",
    price: "₹19,800",
    status: "Sold",
    views: 312,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=200&h=150&fit=crop"
  }];
  const savedVehicles = [{
    id: 1,
    title: "2020 Tesla Model 3",
    price: "₹38,500",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=200&h=150&fit=crop"
  }];
  return <div className="min-h-screen py-8">
      <div className="container max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">My Profile</h1>
          <p className="text-muted-foreground text-lg">Manage your account and listings</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Profile Summary */}
          <Card className="lg:col-span-1 shadow-soft">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <User className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-1">manohar</h3>
                <p className="text-sm text-muted-foreground mb-4">manoharjorige@gmail.com</p>
                <div className="flex items-center gap-1 mb-4">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="font-semibold">4.8</span>
                  <span className="text-sm text-muted-foreground">(24 reviews)</span>
                </div>
                <Separator className="my-4" />
                <div className="w-full space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Member since</span>
                    <span className="font-medium">2020</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Active Listings</span>
                    <span className="font-medium">1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sold</span>
                    <span className="font-medium">3</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="listings" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="listings">
                  <Car className="mr-2 h-4 w-4" />
                  My Listings
                </TabsTrigger>
                <TabsTrigger value="saved">
                  <Heart className="mr-2 h-4 w-4" />
                  Saved
                </TabsTrigger>
                <TabsTrigger value="settings">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </TabsTrigger>
              </TabsList>

              <TabsContent value="listings" className="space-y-4">
                {userListings.map(listing => <Card key={listing.id} className="shadow-soft hover:shadow-hover transition-all">
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <img src={listing.image} alt={listing.title} className="w-32 h-24 object-cover rounded-lg" />
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold text-lg">{listing.title}</h3>
                              <p className="text-xl font-bold text-primary">{listing.price}</p>
                            </div>
                            <Badge variant={listing.status === "Active" ? "default" : "secondary"}>
                              {listing.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-4">{listing.views} views</p>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              Edit
                            </Button>
                            {listing.status === "Active" && <Button size="sm" variant="outline">
                                Mark as Sold
                              </Button>}
                            <Button size="sm" variant="ghost">
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>)}
              </TabsContent>

              <TabsContent value="saved" className="space-y-4">
                {savedVehicles.map(vehicle => <Card key={vehicle.id} className="shadow-soft hover:shadow-hover transition-all">
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <img src={vehicle.image} alt={vehicle.title} className="w-32 h-24 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{vehicle.title}</h3>
                          <p className="text-xl font-bold text-primary mb-4">{vehicle.price}</p>
                          <div className="flex gap-2">
                            <Button size="sm">View Details</Button>
                            <Button size="sm" variant="outline">
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>)}
              </TabsContent>

              <TabsContent value="settings">
                <Card className="shadow-soft">
                  <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                    <CardDescription>Update your profile information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" defaultValue="mj" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue="email@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+91 1234567890" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input id="location" placeholder="City, State" />
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" />
                    </div>
                    <div className="flex gap-4 justify-end pt-4">
                      <Button variant="outline">Cancel</Button>
                      <Button>Save Changes</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>;
};
export default Profile;