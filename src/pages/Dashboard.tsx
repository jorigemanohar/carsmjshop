import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Users, Car, DollarSign } from "lucide-react";

const Dashboard = () => {
  const stats = [
    { title: "Total Listings", value: "1,234", icon: Car, color: "text-blue-500" },
    { title: "Active Users", value: "5,678", icon: Users, color: "text-green-500" },
    { title: "Total Sales", value: "₹2.4M", icon: DollarSign, color: "text-yellow-500" },
    { title: "Monthly Revenue", value: "₹180K", icon: BarChart, color: "text-purple-500" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 mt-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Listings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between border-b pb-2">
                    <div>
                      <p className="font-medium">2020 Honda Civic</p>
                      <p className="text-sm text-muted-foreground">Listed 2 days ago</p>
                    </div>
                    <span className="font-bold text-primary">₹18,500</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "New user registered", time: "5 minutes ago" },
                  { action: "Vehicle sold", time: "1 hour ago" },
                  { action: "New listing added", time: "2 hours ago" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center justify-between border-b pb-2">
                    <p className="text-sm">{activity.action}</p>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
