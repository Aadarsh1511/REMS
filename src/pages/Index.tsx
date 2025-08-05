import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { 
  Building2, Search, MapPin, TrendingUp, Users, Star, ArrowRight, Sparkles, 
  Home, Calculator, PieChart, BarChart3, Play, Phone, Mail, MessageSquare,
  CheckCircle, Award, Shield, Clock, IndianRupee, Mic, Camera, Video
} from "lucide-react";
import { Link } from "react-router-dom";
import SearchForm from "@/components/ui/SearchForm";
import PropertyCategories from "./PropertyCategories";
import AIChat from "@/components/ui/AIChat";
import BuyRentSell from "@/components/ui/BuyRentSell";
import VideoTours from "@/components/ui/VideoTours";
import PropertyListings from "@/components/ui/PropertyListings";
import AIFeatures from "@/components/ui/AIFeatures";







const Index = () => {
  const featuredProperties = [
    {
      id: 1,
      title: "Luxury 3BHK Apartment",
      location: "Bandra West, Mumbai",
      price: "₹2,50,00,000",
      rent: "₹85,000/month",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400",
      rating: 4.8,
      tag: "Featured",
      type: "sale",
      bhk: "3 BHK",
      area: "1,250 sq ft",
      furnished: "Fully Furnished"
    },
    {
      id: 2,
      title: "Modern Villa",
      location: "Whitefield, Bangalore",
      price: "₹1,80,00,000",
      rent: "₹45,000/month",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400",
      rating: 4.9,
      tag: "Premium",
      type: "sale",
      bhk: "4 BHK",
      area: "2,100 sq ft",
      furnished: "Semi Furnished"
    },
    {
      id: 3,
      title: "Cozy 2BHK Flat",
      location: "Koregaon Park, Pune",
      price: "₹95,00,000",
      rent: "₹32,000/month",
      image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400",
      rating: 4.6,
      tag: "Best Value",
      type: "rent",
      bhk: "2 BHK",
      area: "950 sq ft",
      furnished: "Furnished"
    },
    {
      id: 4,
      title: "Studio Apartment",
      location: "Gachibowli, Hyderabad",
      price: "₹45,00,000",
      rent: "₹18,000/month",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400",
      rating: 4.4,
      tag: "Ready to Move",
      type: "rent",
      bhk: "1 BHK",
      area: "600 sq ft",
      furnished: "Fully Furnished"
    },
    {
      id: 5,
      title: "Penthouse Suite",
      location: "Cyber City, Gurgaon",
      price: "₹4,50,00,000",
      rent: "₹1,20,000/month",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400",
      rating: 4.9,
      tag: "Luxury",
      type: "sale",
      bhk: "4 BHK",
      area: "3,200 sq ft",
      furnished: "Designer Furnished"
    },
    {
      id: 6,
      title: "Service Apartment",
      location: "Indiranagar, Bangalore",
      price: "₹75,00,000",
      rent: "₹28,000/month",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400",
      rating: 4.7,
      tag: "New Launch",
      type: "rent",
      bhk: "2 BHK",
      area: "1,100 sq ft",
      furnished: "Fully Furnished"
    }
  ];

  const agents = [
    {
      id: 1,
      name: "Rajesh Sharma",
      specialization: "Luxury Properties",
      experience: "8+ Years",
      rating: 4.9,
      deals: "500+ Deals",
      image: "https://plus.unsplash.com/premium_photo-1689977968861-9c91dbb16049?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      phone: "+91 98765 43210",
      email: "rajesh@realestate.com"
    },
    {
      id: 2,
      name: "Priya Patel",
      specialization: "Residential & Commercial",
      experience: "6+ Years",
      rating: 4.8,
      deals: "350+ Deals",
      image: "https://images.unsplash.com/photo-1606122017369-d782bbb78f32?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      phone: "+91 87654 32109",
      email: "priya@realestate.com"
    },
    {
      id: 3,
      name: "Amit Kumar",
      specialization: "Investment Properties",
      experience: "10+ Years",
      rating: 4.9,
      deals: "600+ Deals",
      image: "https://plus.unsplash.com/premium_photo-1689747698547-271d2d553cee?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      phone: "+91 76543 21098",
      email: "amit@realestate.com"
    }
  ];

  const propertyServices = [
    {
      icon: Calculator,
      title: "EMI Calculator",
      description: "Calculate your monthly EMI with our advanced calculator",
      color: "text-blue-500"
    },
    {
      icon: PieChart,
      title: "Property Valuation",
      description: "Get instant property value estimates using AI",
      color: "text-green-500"
    },
    {
      icon: BarChart3,
      title: "Market Trends",
      description: "Analyze real estate market trends and predictions",
      color: "text-purple-500"
    },
    {
      icon: Shield,
      title: "Legal Verification",
      description: "Complete legal verification and documentation support",
      color: "text-orange-500"
    }
  ];
  const propertyImages = [
    { src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500", className: "absolute top-16 left-8 w-32 h-24 lg:w-48 lg:h-36" },
    { src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500", className: "absolute top-8 right-8 w-28 h-20 lg:w-40 lg:h-32" },
    { src: "https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHJlYWwlMjBlc3RhdGUlMjBidWlsZGluZ3N8ZW58MHx8MHx8fDA%3D", className: "absolute bottom-32 left-12 w-36 h-28 lg:w-52 lg:h-40" },
    { src: "https://images.unsplash.com/photo-1748380868247-cc1a8dec4053?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHJlYWwlMjBlc3RhdGUlMjBidWlsZGluZ3N8ZW58MHx8MHx8fDA%3D", className: "absolute bottom-16 right-16 w-32 h-24 lg:w-48 lg:h-36" },
  ];

  return (
    <div className="min-h-screen  bg-gradient-to-br from-background via-primary/5 to-background">
      <AIChat />
      {/* Hero Section */}
       <section className="relative min-h-[80vh] bg-gradient-to-br from-hero-gradient-start to-hero-gradient-end overflow-hidden">
      {/* Floating Property Images */}
      {propertyImages.map((image, index) => (
        <div
          key={index}
          className={`${image.className} rounded-lg overflow-hidden shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300 hidden sm:block`}
        >
          <img
            src={image.src}
            alt={`Property ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 lg:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-8 leading-tight">
            Find{" "}
            <span className="text-primary font-bold">exclusive homes</span>{" "}
            that fit your life style
          </h1>
          
          {/* Search Form */}
          <Card className="bg-background/95 backdrop-blur-sm border-border shadow-xl p-0 mt-12 overflow-hidden">
            <Tabs defaultValue="buy" className="w-full">
              <TabsList className="grid w-full grid-cols-7 h-auto p-0 bg-transparent rounded-none border-b border-border">
                <TabsTrigger 
                  value="buy" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary py-4 px-6"
                >
                  Buy
                </TabsTrigger>
                <TabsTrigger 
                  value="rent" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary py-4 px-6"
                >
                  Rent
                </TabsTrigger>
                <TabsTrigger 
                  value="new-launch" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary py-4 px-6 relative"
                >
                  New Launch
                  <div className="absolute top-3 right-4 w-2 h-2 bg-red-500 rounded-full"></div>
                </TabsTrigger>
                <TabsTrigger 
                  value="commercial" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary py-4 px-6"
                >
                  Commercial
                </TabsTrigger>
                <TabsTrigger 
                  value="plots-land" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary py-4 px-6"
                >
                  Plots/Land
                </TabsTrigger>
                <TabsTrigger 
                  value="projects" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary py-4 px-6"
                >
                  Projects
                </TabsTrigger>
                <TabsTrigger 
                  value="post-property" 
                  className="rounded-none gap-2 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary py-4 px-6"
                >
                  Post Property
                  <Badge variant="default" className="bg-green-500 text-white text-[10px] w-[40px] h-[15px] top-1 right-2 absolute">
                    FREE
                  </Badge>
                </TabsTrigger>
              </TabsList>

              <div className="p-6">
                <TabsContent value="buy" className="space-y-4 mt-0">
                  <SearchForm />
                </TabsContent>
                <TabsContent value="rent" className="space-y-4 mt-0">
                  <SearchForm />
                </TabsContent>
                <TabsContent value="new-launch" className="space-y-4 mt-0">
                  <SearchForm />
                </TabsContent>
                <TabsContent value="commercial" className="space-y-4 mt-0">
                  <SearchForm />
                </TabsContent>
                <TabsContent value="plots-land" className="space-y-4 mt-0">
                  <SearchForm />
                </TabsContent>
                <TabsContent value="projects" className="space-y-4 mt-0">
                  <SearchForm />
                </TabsContent>
                <TabsContent value="post-property" className="space-y-4 mt-0">
                  <div className="text-center py-8">
                    <h3 className="text-xl font-semibold text-foreground mb-2">Post Your Property for FREE</h3>
                    <p className="text-muted-foreground mb-4">List your property and reach thousands of potential buyers and tenants</p>
                    <Button className="bg-search-button text-search-button-foreground hover:bg-search-button/90">
                      Get Started
                    </Button>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </Card>

          {/* Popular Searches */}
          <div className="mt-20 text-left">
            <p className="text-muted-foreground text-gray-900 mb-3 font-bold">Popular Search</p>
            <div className="flex flex-wrap gap-2">
              {[
                "Jersey City", "Journal square", "Hoboken", "Bryant park",
                "Tribeca", "Dumbo", "kumbo", "kut", "Harlem"
              ].map((location) => (
                <Button
                  key={location}
                  variant="outline"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground hover:border-primary"
                >
                  {location}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

<PropertyCategories />
<BuyRentSell />

      {/* Video Tour Section */}
      <VideoTours />
      {/* Featured Properties with Enhanced Design */}
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Premium Properties</h2>
            <p className="text-xl text-muted-foreground">Handpicked properties for sale and rent</p>
            
            <div className="flex justify-center  mt-8">
              <Tabs defaultValue="all" className="w-auto border border-border rounded-lg">
                <TabsList className="flex space-x-2 bg-blue-50 p-1 rounded-lg">
                  <TabsTrigger value="all">All Properties</TabsTrigger>
                  <TabsTrigger value="sale">For Sale</TabsTrigger>
                  <TabsTrigger value="rent">For Rent</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
          
          <Carousel className="w-full">
            <CarouselContent className="-ml-2 md:-ml-4">
              {featuredProperties.map((property) => (
                <CarouselItem key={property.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="card-hover interactive-card overflow-hidden h-full">
                    <div className="property-image relative h-52">
                      <img 
                        src={property.image} 
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
                        {property.tag}
                      </Badge>
                      <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
                        {property.type === 'sale' ? 'Sale' : 'Rent'}
                      </Badge>
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="bg-black/70 text-white p-2 rounded text-sm">
                          <div className="flex justify-between">
                            <span>{property.bhk}</span>
                            <span>{property.area}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-xl mb-2">{property.title}</h3>
                      <p className="text-muted-foreground mb-3 flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {property.location}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Furnishing:</span>
                          <span>{property.furnished}</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <div className="text-2xl font-bold text-primary">
                            {property.type === 'sale' ? property.price : property.rent}
                          </div>
                          {property.type === 'sale' && (
                            <div className="text-sm text-muted-foreground">
                              Rent: {property.rent}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                          <span>{property.rating}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
          
          <div className="text-center mt-12">
            <Link to="/search">
              <Button size="lg" className="btn-property">
                View All Properties
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Property Services Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Property Services</h2>
            <p className="text-xl text-muted-foreground">Complete real estate solutions at your fingertips</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {propertyServices.map((service, index) => (
              <Card key={index} className="card-hover text-center p-8 hover:shadow-xl transition-all duration-300">
                <div className="mb-6">
                  <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${
                    index === 0 ? 'from-blue-100 to-blue-50' :
                    index === 1 ? 'from-green-100 to-green-50' :
                    index === 2 ? 'from-purple-100 to-purple-50' :
                    'from-orange-100 to-orange-50'
                  }`}>
                    <service.icon className={`h-8 w-8 ${service.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <Button variant="outline" size="sm" className="w-full bg-blue-500 text-white hover:bg-blue-400">
                  Try Now
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Agents Section */}
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Meet Our Expert Agents</h2>
            <p className="text-xl text-muted-foreground">Trusted professionals to guide your property journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {agents.map((agent) => (
              <Card key={agent.id} className="card-hover text-center overflow-hidden">
                <CardContent className="p-8">
                  <div className="relative mb-6">
                    <img 
                      src={agent.image} 
                      alt={agent.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-primary/20"
                    />
                    <Badge className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{agent.name}</h3>
                  <p className="text-primary font-medium mb-2">{agent.specialization}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div>
                      <div className="text-muted-foreground">Experience</div>
                      <div className="font-semibold">{agent.experience}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Deals Closed</div>
                      <div className="font-semibold">{agent.deals}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center mb-6">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="font-semibold">{agent.rating}</span>
                    <span className="text-muted-foreground ml-1">(150+ reviews)</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-yellow-500 text-white hover:bg-yellow-400">
                      <MessageSquare className="h-4 w-4 mr-1 " />
                      Chat
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <PropertyListings />

      {/* Enquiry Form Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Get Expert Consultation</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Connect with our property experts for personalized advice and assistance
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary p-3 rounded-full">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Free Property Consultation</h3>
                    <p className="text-muted-foreground">Get expert advice on buying, selling, or renting</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-primary p-3 rounded-full">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">24/7 Support</h3>
                    <p className="text-muted-foreground">Round-the-clock assistance for all your queries</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-primary p-3 rounded-full">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Trusted Professionals</h3>
                    <p className="text-muted-foreground">Verified agents with proven track records</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="p-8">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl">Request a Callback</CardTitle>
                <p className="text-muted-foreground">Fill in your details and we'll get back to you</p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Enter your first name" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Enter your last name" />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+91 98765 43210" />
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="your.email@example.com" />
                </div>
                
                <div>
                  <Label htmlFor="propertyType">Property Interest</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="buy">Looking to Buy</SelectItem>
                      <SelectItem value="sell">Want to Sell</SelectItem>
                      <SelectItem value="rent">Looking for Rent</SelectItem>
                      <SelectItem value="lease">Want to Lease Out</SelectItem>
                      <SelectItem value="investment">Investment Opportunity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="budget">Budget Range</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="below-50">Below ₹50 Lakhs</SelectItem>
                      <SelectItem value="50-100">₹50L - ₹1 Crore</SelectItem>
                      <SelectItem value="100-200">₹1Cr - ₹2 Crores</SelectItem>
                      <SelectItem value="200-500">₹2Cr - ₹5 Crores</SelectItem>
                      <SelectItem value="above-500">Above ₹5 Crores</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="location">Preferred Location</Label>
                  <Input id="location" placeholder="City, Area, or Landmark" />
                </div>
                
                <div>
                  <Label htmlFor="message">Additional Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us more about your requirements..."
                    rows={3}
                  />
                </div>
                
                <Button className="w-full btn-property">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Request Callback
                </Button>
                
                <p className="text-sm text-center text-muted-foreground">
                  By submitting, you agree to our Terms of Service and Privacy Policy
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <AIFeatures/>

      {/* Stats Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Impact in Numbers</h2>
            <p className="text-lg text-muted-foreground">Trusted by thousands across India</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary mb-2">25K+</div>
              <div className="text-muted-foreground">Properties Listed</div>
              <div className="text-sm text-primary">+2.5K this month</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <div className="text-muted-foreground">Happy Customers</div>
              <div className="text-sm text-primary">98% satisfaction</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary mb-2">5K+</div>
              <div className="text-muted-foreground">Expert Agents</div>
              <div className="text-sm text-primary">Verified professionals</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary mb-2">200+</div>
              <div className="text-muted-foreground">Cities Covered</div>
              <div className="text-sm text-primary">Across India</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Find Your Dream Home?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers who found their perfect property with us
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <Button size="lg" className="btn-hero pulse-primary">
                <Users className="mr-2 h-5 w-5" />
                Get Started
              </Button>
            </Link>
            <Link to="/book-visit">
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Schedule a Visit
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
