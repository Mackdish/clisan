import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarClock, FileText, MessageCircle } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to talk to a real engineer?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Book a free 30-minute consultation, request a written quote, or reach us on WhatsApp — whichever suits your project.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <Button asChild size="lg" variant="secondary" className="h-auto py-4">
              <Link to="/contact">
                <CalendarClock className="h-5 w-5 mr-2" />
                <span className="text-left">
                  <div className="font-semibold text-sm">Book consultation</div>
                  <div className="text-xs opacity-70 font-normal">30 min · free</div>
                </span>
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="h-auto py-4">
              <Link to="/contact">
                <FileText className="h-5 w-5 mr-2" />
                <span className="text-left">
                  <div className="font-semibold text-sm">Request quote</div>
                  <div className="text-xs opacity-70 font-normal">3-day turnaround</div>
                </span>
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="h-auto py-4">
              <a href="https://wa.me/254791491636" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5 mr-2" />
                <span className="text-left">
                  <div className="font-semibold text-sm">WhatsApp us</div>
                  <div className="text-xs opacity-70 font-normal">Mon–Sat</div>
                </span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
