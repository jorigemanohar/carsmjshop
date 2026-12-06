import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <h1 className="text-4xl font-bold mb-8">About AutoMarket</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              AutoMarket is the leading platform for buying and selling second-hand vehicles. 
              We connect buyers and sellers in a secure, transparent marketplace that makes 
              vehicle transactions simple and trustworthy.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Why Choose Us</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Verified listings with detailed vehicle information</li>
              <li>Secure payment processing</li>
              <li>User ratings and reviews</li>
              <li>24/7 customer support</li>
              <li>Wide selection of vehicles</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
