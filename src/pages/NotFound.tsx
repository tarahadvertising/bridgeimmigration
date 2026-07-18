import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Compass, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/Button";

export const NotFound: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface pt-24 px-4">
      <div className="max-w-md text-center bg-white border border-border p-12 rounded-sm shadow-md">
        <div className="w-16 h-16 bg-secondary/15 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
          <Compass className="w-8 h-8 text-secondary animate-spin-slow" />
        </div>
        
        <h1 className="text-4xl font-display font-bold text-primary tracking-tight mb-2">
          404 - Lost Course
        </h1>
        
        <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-4">
          Unregistered Schengen Coordinates
        </p>
        
        <p className="text-xs text-muted leading-relaxed font-light mb-8">
          The relocation address you navigated to does not exist in our registered database records. Let's align your files and head back home.
        </p>

        <Link to="/">
          <Button variant="primary" icon={<ArrowRight className="w-4 h-4" />} fullWidth={true}>
            Return To Headquarters
          </Button>
        </Link>
      </div>
    </div>
  );
};
