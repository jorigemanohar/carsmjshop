import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Car, DollarSign, TrendingUp, AlertCircle } from "lucide-react";

const Admin = () => {
  const stats = [
    { title: "Total Users", value: "12,543", icon: Users, change: "+12.3%" },
    { title: "Active Listings", value: "1,234", icon: Car, change: "+8.1%" },
    { title: "Total Revenue", value: "$54,231", icon: DollarSign, change: "+23.5%" },
    { title: "Transactions", value: "342", icon: TrendingUp, change: "+15.2%" },
  ];

  const recentListings = [
    {
      id: 1,
      title: "2021 Honda Civic",
      seller: "kishan",
      price: "₹22,500",
      status: "Pending Review",
    },
    {
      id: 2,
      title: "2020 Toyota Camry",
      seller: "kalyan",
      price: "₹24,800",
      status: "Approved",
    },
    {
      id: 3,
      title: "2019 Ford F-150",
      seller: "deepak",
      price: "₹32,900",
      status: "Flagged",
    },
  ];

  const flaggedContent = [
    {
      id: 1,
      type: "Listing",
      title: "2019 Ford F-150",
      reason: "Suspicious pricing",
      reporter: "User #4521",
    },
    {
      id: 2,
      type: "User",
      title: "Account #7832",
      reason: "Multiple spam reports",
      reporter: "System Auto-Flag",
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
          <p className="text-muted-foreground text-lg">
            Manage users, listings, and monitor platform activity
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-soft">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-accent">
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="listings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="listings">Listings</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="flagged">
              <AlertCircle className="mr-2 h-4 w-4" />
              Flagged Content
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listings">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Recent Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentListings.map((listing) => (
                    <div
                      key={listing.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div>
                        <h3 className="font-semibold">{listing.title}</h3>
                        <p className="text-sm text-muted-foreground">by {listing.seller}</p>
                        <p className="text-lg font-bold text-primary mt-1">{listing.price}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            listing.status === "Approved"
                              ? "default"
                              : listing.status === "Flagged"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {listing.status}
                        </Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            View
                          </Button>
                          {listing.status === "Pending Review" && (
                            <>
                              <Button size="sm">Approve</Button>
                              <Button size="sm" variant="destructive">
                                Reject
                              </Button>
                            </>
                          )}
                          {listing.status === "Flagged" && (
                            <Button size="sm" variant="destructive">
                              Review
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>User Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">User management interface coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="flagged">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Flagged Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {flaggedContent.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg bg-destructive/5"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="destructive">{item.type}</Badge>
                          <h3 className="font-semibold">{item.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">Reason: {item.reason}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Reported by: {item.reporter}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Review
                        </Button>
                        <Button size="sm" variant="destructive">
                          Remove
                        </Button>
                        <Button size="sm" variant="ghost">
                          Dismiss
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
