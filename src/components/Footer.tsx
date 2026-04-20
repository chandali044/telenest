import { Truck } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Truck className="h-6 w-6 text-primary" />
            <span className="font-display text-lg font-bold tracking-wider text-foreground">
            TELENEST<span className="text-primary"> TRUCKING</span>
          </span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Telenest Trucking LLC. All rights reserved. | Nationwide Truck Dispatch Services
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
