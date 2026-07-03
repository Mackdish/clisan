import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Briefcase, Leaf, Monitor, Rocket, BarChart3, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const programs = [
  {
    id: 1,
    title: "Digital Skills Training",
    description: "Comprehensive training equipping learners with practical, future-ready digital competencies.",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "text-blue-600",
  },
  {
    id: 2,
    title: "Corporate Training & Consultancy",
    description: "Tailored advisory and training services to strengthen capacity and improve performance.",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "text-purple-600",
  },
  {
    id: 3,
    title: "Agribusiness Advisory",
    description: "Advisory and capacity-building for agribusinesses, farmer groups, and agricultural enterprises.",
    icon: Leaf,
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "text-green-600",
  },
  {
    id: 4,
    title: "Digital Solutions",
    description: "End-to-end digital transformation solutions to improve efficiency and scale operations.",
    icon: Monitor,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "text-cyan-600",
  },
  {
    id: 5,
    title: "Business Development & Growth",
    description: "Strategic support for enterprises to refine strategies and expand into new markets.",
    icon: Rocket,
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "text-orange-600",
  },
  {
    id: 6,
    title: "Operations & Financial Management",
    description: "Strengthening internal systems to support sustainable growth and accountability.",
    icon: BarChart3,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    color: "text-pink-600",
  },
];

const ProgramsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Programs
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive solutions in digital skills development, workforce readiness, 
            business growth, and digital transformation for individuals and enterprises.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program) => (
            <Card
              key={program.id}
              className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className={`p-2 rounded-lg bg-background/90 ${program.color}`}>
                    <program.icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{program.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {program.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" asChild className="p-0 h-auto font-medium text-primary hover:text-primary/80">
                  <Link to="/programs">
                    Learn More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <Link to="/programs">
              View All Programs
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
