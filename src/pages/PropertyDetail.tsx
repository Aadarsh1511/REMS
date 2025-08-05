import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Heart, 
  Share2, 
  Phone, 
  MessageCircle, 
  Calendar,
  Star,
  Car,
  Wifi,
  Shield,
  Dumbbell,
  Trees,
  Camera,
  Play,
  Calculator,
  TrendingUp,
  Building,
  Train,
  School,
  ShoppingCart,
  Hospital
} from "lucide-react";

const PropertyDetail = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [loanAmount, setLoanAmount] = useState(2000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const images = [
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    "https://images.unsplash.com/photo-1493663284031-b7e3aaa4cab7?w=800"
  ];

  const amenities = [
    { icon: Car, name: "Covered Parking", available: true },
    { icon: Wifi, name: "High-Speed Internet", available: true },
    { icon: Shield, name: "24/7 Security", available: true },
    { icon: Dumbbell, name: "Fitness Center", available: true },
    { icon: Trees, name: "Garden Area", available: true },
    { icon: Building, name: "Elevator", available: false },
  ];

  const nearbyPlaces = [
    { type: "Metro", name: "Bandra Station", distance: "0.5 km", icon: Train },
    { type: "School", name: "St. Andrews School", distance: "1.2 km", icon: School },
    { type: "Mall", name: "Palladium Mall", distance: "2.1 km", icon: ShoppingCart },
    { type: "Hospital", name: "Lilavati Hospital", distance: "1.8 km", icon: Hospital },
  ];

  const calculateEMI = () => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenure * 12;
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Image Gallery */}
      <div className="relative h-96 lg:h-[500px]">
        <img 
          src={images[currentImage]} 
          alt="Property" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        {/* Navigation */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
          <Button variant="ghost" className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30">
            ← Back to Search
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30">
              <Heart className="h-4 w-4" />
            </Button>
            <Button variant="ghost" className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Image Counter & Gallery Controls */}
        <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
          {currentImage + 1} / {images.length}
        </div>
        
        <div className="absolute bottom-4 left-4 flex gap-2">
          <Button variant="ghost" className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30">
            <Camera className="h-4 w-4 mr-2" />
            {images.length} Photos
          </Button>
          <Button variant="ghost" className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30">
            <Play className="h-4 w-4 mr-2" />
            Virtual Tour
          </Button>
        </div>

        {/* Thumbnail Navigation */}
        <div className="absolute bottom-20 left-4 flex gap-2">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                currentImage === index ? 'border-white' : 'border-white/50'
              }`}
            >
              <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Header */}
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-4xl font-bold mb-2">Luxury 3BHK Apartment</h1>
                  <p className="text-muted-foreground text-lg flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    Bandra West, Mumbai, Maharashtra
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">₹2,50,00,000</div>
                  <div className="text-sm text-muted-foreground">₹20,833/sq ft</div>
                </div>
              </div>

              <div className="flex items-center gap-6 text-muted-foreground mb-4">
                <div className="flex items-center">
                  <Bed className="h-4 w-4 mr-2" />
                  3 Bedrooms
                </div>
                <div className="flex items-center">
                  <Bath className="h-4 w-4 mr-2" />
                  2 Bathrooms
                </div>
                <div className="flex items-center">
                  <Square className="h-4 w-4 mr-2" />
                  1,200 sq ft
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-2 fill-yellow-400 text-yellow-400" />
                  4.8 Rating
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Ready to Move</Badge>
                <Badge variant="secondary">Prime Location</Badge>
                <Badge variant="secondary">Luxury</Badge>
                <Badge className="bg-success text-success-foreground">Best ROI</Badge>
                <Badge className="bg-warning text-warning-foreground">Great for Families</Badge>
              </div>
            </div>

            <Separator />

            {/* Property Details Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="location">Location</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="insights">AI Insights</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card className="card-gradient">
                  <CardHeader>
                    <CardTitle>Property Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      This stunning 3BHK apartment in the heart of Bandra West offers the perfect blend of 
                      luxury and convenience. Featuring spacious rooms with abundant natural light, modern 
                      fixtures, and premium finishes throughout. The property boasts panoramic city views 
                      and is located in one of Mumbai's most prestigious neighborhoods, offering excellent 
                      connectivity to business districts and entertainment hubs.
                    </p>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="card-gradient">
                    <CardHeader>
                      <CardTitle className="text-lg">Property Highlights</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span>Property Type</span>
                        <span className="font-medium">Apartment</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Built Year</span>
                        <span className="font-medium">2019</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Floor</span>
                        <span className="font-medium">12th of 25</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Facing</span>
                        <span className="font-medium">East-West</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Furnishing</span>
                        <span className="font-medium">Semi-Furnished</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Possession</span>
                        <span className="font-medium text-success">Immediate</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="card-gradient">
                    <CardHeader>
                      <CardTitle className="text-lg">Area Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span>Carpet Area</span>
                        <span className="font-medium">1,200 sq ft</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Built-up Area</span>
                        <span className="font-medium">1,350 sq ft</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Super Area</span>
                        <span className="font-medium">1,500 sq ft</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Balcony</span>
                        <span className="font-medium">2 (150 sq ft)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Parking</span>
                        <span className="font-medium">2 Covered</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="features" className="space-y-6">
                <Card className="card-gradient">
                  <CardHeader>
                    <CardTitle>Amenities & Features</CardTitle>
                    <CardDescription>Available facilities and features</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {amenities.map((amenity, index) => (
                        <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg border ${
                          amenity.available ? 'bg-success/10 border-success/20' : 'bg-muted/50 border-muted'
                        }`}>
                          <amenity.icon className={`h-5 w-5 ${
                            amenity.available ? 'text-success' : 'text-muted-foreground'
                          }`} />
                          <span className={`text-sm ${
                            amenity.available ? 'text-foreground' : 'text-muted-foreground line-through'
                          }`}>
                            {amenity.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="location" className="space-y-6">
                <Card className="card-gradient">
                  <CardHeader>
                    <CardTitle>Location & Connectivity</CardTitle>
                    <CardDescription>Nearby places and transportation</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center text-muted-foreground">
                        <MapPin className="h-8 w-8 mx-auto mb-2" />
                        <p>Interactive Map View</p>
                        <p className="text-sm">Google Maps Integration</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {nearbyPlaces.map((place, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <place.icon className="h-5 w-5 text-primary" />
                            <div>
                              <p className="font-medium">{place.name}</p>
                              <p className="text-sm text-muted-foreground">{place.type}</p>
                            </div>
                          </div>
                          <Badge variant="secondary">{place.distance}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="space-y-6">
                <Card className="card-gradient">
                  <CardHeader>
                    <CardTitle>Legal Documents</CardTitle>
                    <CardDescription>Verified property documents</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { name: "Property Title Deed", status: "Verified", type: "PDF" },
                      { name: "Municipal Approval", status: "Verified", type: "PDF" },
                      { name: "Building Plan", status: "Verified", type: "PDF" },
                      { name: "NOC Certificate", status: "Pending", type: "PDF" },
                      { name: "Tax Receipt", status: "Verified", type: "PDF" },
                    ].map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className="bg-primary/10 p-2 rounded">
                            <Shield className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-sm text-muted-foreground">{doc.type} Document</p>
                          </div>
                        </div>
                        <Badge variant={doc.status === "Verified" ? "default" : "secondary"}>
                          {doc.status}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="insights" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="card-gradient">
                    <CardHeader>
                      <CardTitle className="text-lg">🤖 AI Price Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Market Value</span>
                        <span className="font-medium">₹2,45,00,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Listed Price</span>
                        <span className="font-medium text-primary">₹2,50,00,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Price Difference</span>
                        <span className="font-medium text-warning">+2.04%</span>
                      </div>
                      <Progress value={95} className="mt-2" />
                      <p className="text-sm text-muted-foreground">
                        This property is priced 2% above market rate but offers premium amenities.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="card-gradient">
                    <CardHeader>
                      <CardTitle className="text-lg">📈 Investment Insights</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Expected ROI</span>
                        <span className="font-medium text-success">8.5% annually</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Rental Yield</span>
                        <span className="font-medium">3.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Price Appreciation</span>
                        <span className="font-medium text-success">+12% (3 years)</span>
                      </div>
                      <div className="bg-success/10 p-3 rounded-lg">
                        <p className="text-sm text-success font-medium">
                          💡 Great investment opportunity! This area has shown consistent growth.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="card-gradient">
                  <CardHeader>
                    <CardTitle>🎯 AI Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-primary/10 p-4 rounded-lg">
                        <h4 className="font-medium text-primary mb-2">🏠 Similar Properties</h4>
                        <p className="text-sm text-muted-foreground">
                          Based on your preferences, we found 3 similar properties in nearby areas 
                          with better pricing options.
                        </p>
                      </div>
                      <div className="bg-warning/10 p-4 rounded-lg">
                        <h4 className="font-medium text-warning mb-2">⏰ Best Time to Buy</h4>
                        <p className="text-sm text-muted-foreground">
                          Market analysis suggests property prices in this area may increase by 
                          5-7% in the next 6 months.
                        </p>
                      </div>
                      <div className="bg-success/10 p-4 rounded-lg">
                        <h4 className="font-medium text-success mb-2">💰 Negotiation Tip</h4>
                        <p className="text-sm text-muted-foreground">
                          The property has been listed for 45 days. You may negotiate for 
                          3-5% discount on the asking price.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card className="card-gradient sticky top-6">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">John Doe</h3>
                    <p className="text-sm text-muted-foreground">Property Agent</p>
                    <div className="flex items-center mt-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm">4.9 (127 reviews)</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full btn-hero" size="lg">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat with Agent
                </Button>
                <Button variant="property" className="w-full" size="lg">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Visit
                </Button>
              </CardContent>
            </Card>

            {/* EMI Calculator */}
            <Card className="card-gradient">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calculator className="mr-2 h-5 w-5" />
                  EMI Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Loan Amount: ₹{(loanAmount / 100000).toFixed(1)}L
                  </label>
                  <input
                    type="range"
                    min="500000"
                    max="5000000"
                    step="100000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Interest Rate: {interestRate}%
                  </label>
                  <input
                    type="range"
                    min="6"
                    max="15"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Tenure: {tenure} years
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="1"
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="bg-primary/10 p-4 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground">Monthly EMI</p>
                  <p className="text-2xl font-bold text-primary">₹{calculateEMI().toLocaleString()}</p>
                </div>

                <Button variant="outline" className="w-full">
                  Get Pre-Approved
                </Button>
              </CardContent>
            </Card>

            {/* Market Trends */}
            <Card className="card-gradient">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Market Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Average Price/sq ft</p>
                  <p className="text-xl font-bold">₹20,833</p>
                  <p className="text-sm text-success">↗ +8.5% this year</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Demand Score</span>
                    <span className="font-medium">8.5/10</span>
                  </div>
                  <Progress value={85} />
                </div>
                
                <div className="text-xs text-muted-foreground">
                  <p>• High demand area</p>
                  <p>• Good connectivity</p>
                  <p>• Appreciating market</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;