import React from 'react'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Search, MapPin, Mic } from "lucide-react";


const SearchForm = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-4 items-center">
      <div className="flex items-center gap-2 flex-1">
        <Select defaultValue="residential">
          <SelectTrigger className="w-36 bg-background border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="residential">Residential</SelectItem>
            <SelectItem value="commercial">Commercial</SelectItem>
            <SelectItem value="industrial">Industrial</SelectItem>
          </SelectContent>
        </Select>
        
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder='Search "Flats for rent in sector 77 Noida"'
            className="bg-background border-border pl-10 pr-20"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-1 text-muted-foreground hover:text-foreground"
            >
              <MapPin className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-1 text-muted-foreground hover:text-foreground"
            >
              <Mic className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <Button 
        className="bg-search-button text-search-button-foreground hover:bg-search-button/90 px-8 py-2.5 font-medium"
        size="lg"
      >
        Search
      </Button>
    </div>
  );
};

export default SearchForm;