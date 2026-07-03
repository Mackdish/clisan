import { ArrowRight, TrendingUp, Palette, Database, Headphones, Megaphone, Code, GraduationCap, Briefcase, Leaf, Monitor, Rocket, BarChart3, Users, CheckCircle, Network, Camera } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const trainingPrograms = [
  {
    id: 1,
    title: "Stock Market Trading",
    description: "Master the art of trading in the stock market with our comprehensive program covering technical analysis, fundamental analysis, and risk management strategies.",
    icon: TrendingUp,
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: ["Technical Analysis", "Chart Reading", "Risk Management", "Trading Psychology", "Market Research"],
    duration: "8 Weeks",
    color: "text-green-600 bg-green-100",
  },
  {
    id: 2,
    title: "AI for Graphics Design",
    description: "Learn to leverage cutting-edge AI tools to create stunning graphics, illustrations, and visual content with unprecedented speed and creativity.",
    icon: Palette,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: ["Midjourney & DALL-E", "Adobe Firefly", "Logo Design", "Social Media Graphics", "Brand Identity"],
    duration: "6 Weeks",
    color: "text-pink-600 bg-pink-100",
  },
  {
    id: 3,
    title: "AI for Data Science & Data Annotation",
    description: "Dive into the world of data science and learn professional data annotation techniques used by major tech companies worldwide.",
    icon: Database,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: ["Python for Data Science", "Machine Learning Basics", "Data Annotation", "Data Cleaning", "Visualization"],
    duration: "10 Weeks",
    color: "text-blue-600 bg-blue-100",
  },
  {
    id: 4,
    title: "Virtual Assistance (VA)",
    description: "Develop the essential skills needed to provide professional remote administrative, technical, and creative support services to clients globally.",
    icon: Headphones,
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: ["Calendar Management", "Email Handling", "Customer Service", "Project Management", "Communication Tools"],
    duration: "4 Weeks",
    color: "text-purple-600 bg-purple-100",
  },
  {
    id: 5,
    title: "Digital Marketing Opportunities",
    description: "Learn the complete digital marketing ecosystem including SEO, social media marketing, content strategy, email marketing, and paid advertising.",
    icon: Megaphone,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: ["SEO & SEM", "Social Media Marketing", "Content Strategy", "Email Marketing", "Analytics"],
    duration: "8 Weeks",
    color: "text-orange-600 bg-orange-100",
  },
  {
    id: 6,
    title: "Website Development",
    description: "Build modern, responsive, and dynamic websites using the latest web technologies, frameworks, and best practices in the industry.",
    icon: Code,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: ["HTML, CSS, JavaScript", "React & Modern Frameworks", "Responsive Design", "API Integration", "Deployment"],
    duration: "12 Weeks",
    color: "text-cyan-600 bg-cyan-100",
  },
];

const servicePrograms = [
  {
    id: 1,
    title: "Digital Skills Training Program",
    description: "Comprehensive Digital Skills Training aimed at equipping learners with practical, future-ready competencies. The program integrates all training initiatives into a unified digital skills pathway.",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: [
      "Coding for Kids programmes using age-appropriate curricula",
      "Interactive and project-based learning approaches",
      "Problem-solving and creative thinking development",
      "Foundational and intermediate digital literacy skills",
      "Workforce readiness and employability preparation"
    ],
    duration: "Flexible",
    color: "text-blue-600 bg-blue-100",
  },
  {
    id: 2,
    title: "Corporate Training & Consultancy Program",
    description: "Supporting individuals, organisations, and institutions to strengthen capacity, improve performance, and access growth opportunities through tailored advisory and training services.",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: [
      "Business, grant, and proposal writing",
      "Fundraising strategy development and application support",
      "CV revamping, CV optimisation, and LinkedIn profile development",
      "Career coaching, interview preparation, and career strategy support",
      "Workforce connection services and talent matching"
    ],
    duration: "Customised",
    color: "text-purple-600 bg-purple-100",
  },
  {
    id: 3,
    title: "Agribusiness & Agricultural Advisory Program",
    description: "Advisory and capacity-building services to agribusinesses, farmer groups, and agricultural enterprises. Focused on improving productivity, sustainability, and market access.",
    icon: Leaf,
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: [
      "Practical advisory support for agricultural enterprises",
      "Capacity building for farmer groups",
      "Market access and value chain integration",
      "Digital integration within agricultural value chains",
      "Sustainability and productivity improvement"
    ],
    duration: "Ongoing",
    color: "text-green-600 bg-green-100",
  },
  {
    id: 4,
    title: "Digital Solutions Program",
    description: "End-to-end digital transformation solutions for organisations and enterprises seeking to improve efficiency and scale operations through technology.",
    icon: Monitor,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: [
      "Custom software development",
      "Web development and digital platforms",
      "CRM systems and business process management solutions",
      "Digital management and automation systems",
      "Process digitisation to reduce manual work and errors"
    ],
    duration: "Project-based",
    color: "text-cyan-600 bg-cyan-100",
  },
  {
    id: 5,
    title: "Business Development & Growth Advisory Program",
    description: "Supporting enterprises at different growth stages to refine strategies, strengthen operations, and expand into new markets.",
    icon: Rocket,
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: [
      "Sales and marketing strategy development",
      "Go-to-market (GTM) strategy design",
      "Customer acquisition and market segmentation",
      "Business model refinement and pricing strategy",
      "Partnership development and market expansion planning"
    ],
    duration: "Advisory",
    color: "text-orange-600 bg-orange-100",
  },
  {
    id: 6,
    title: "Operations, Financial Management & Performance Program",
    description: "Strengthening internal systems to support sustainable growth and accountability through operational excellence and financial management.",
    icon: BarChart3,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: [
      "Operations and process optimisation",
      "Cost reduction and efficiency audits",
      "Financial tracking, budgeting, and reporting systems",
      "Monitoring, evaluation, and KPI development",
      "Performance dashboards and data-informed decision support"
    ],
    duration: "Ongoing",
    color: "text-pink-600 bg-pink-100",
  },
  {
    id: 7,
    title: "Capacity Building & Ongoing Advisory Support Program",
    description: "Continuous support to founders, teams, and organisations through structured capacity-building and advisory services during implementation and scaling phases.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: [
      "One-on-one and group coaching",
      "Staff training on sales, operations, finance, and digital tools",
      "Ongoing advisory support during implementation",
      "Scaling phase guidance and mentorship",
      "Team development and leadership coaching"
    ],
    duration: "Continuous",
    color: "text-indigo-600 bg-indigo-100",
  },
  {
    id: 8,
    title: "Network Infrastructure Installation",
    description: "Professional design, installation, and configuration of reliable network infrastructure for businesses, institutions, and organisations — enabling secure, fast, and scalable connectivity.",
    icon: Network,
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: [
      "Structured cabling and LAN/WAN setup",
      "Wireless network design and deployment",
      "Router, switch, and firewall configuration",
      "Network security and access control",
      "Ongoing network monitoring and maintenance"
    ],
    duration: "Project-based",
    color: "text-teal-600 bg-teal-100",
  },
  {
    id: 9,
    title: "CCTV System Installation",
    description: "End-to-end CCTV and surveillance solutions to protect homes, offices, schools, and commercial premises — combining modern camera technology with reliable remote monitoring.",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    topics: [
      "Site assessment and surveillance system design",
      "HD and IP camera installation",
      "DVR/NVR setup and secure video storage",
      "Remote monitoring via mobile and web",
      "System maintenance, support, and upgrades"
    ],
    duration: "Project-based",
    color: "text-red-600 bg-red-100",
  },
];

const ProgramCard = ({ program, index, isAlternate = false }: { program: typeof trainingPrograms[0] | typeof servicePrograms[0]; index: number; isAlternate?: boolean }) => (
  <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl">
    <div className={`grid lg:grid-cols-2 gap-0 ${isAlternate && index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
      {/* Image */}
      <div className={`relative h-64 lg:h-auto min-h-[280px] ${isAlternate && index % 2 === 1 ? "lg:col-start-2" : ""}`}>
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent lg:bg-gradient-to-r" />
        <div className="absolute top-4 left-4">
          <div className={`p-3 rounded-xl ${program.color}`}>
            <program.icon className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={`p-6 lg:p-8 flex flex-col justify-center ${isAlternate && index % 2 === 1 ? "lg:col-start-1" : ""}`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
            {program.duration}
          </span>
        </div>
        
        <CardTitle className="text-2xl md:text-3xl mb-4">
          {program.title}
        </CardTitle>
        
        <CardDescription className="text-base leading-relaxed mb-6">
          {program.description}
        </CardDescription>

        {/* Topics */}
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Key Focus Areas:</h4>
          <ul className="space-y-2">
            {program.topics.map((topic) => (
              <li key={topic} className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{topic}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button asChild className="w-fit">
          <a href="https://forms.gle/SCvGFhuHG5DxsQxi9" target="_blank" rel="noopener noreferrer">
            Enroll Now
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  </Card>
);

const Programs = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-gradient">Programs</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Clisanco Technologies is your comprehensive partner in digital skills development, 
              workforce readiness, business growth, and digital transformation. Our programs are 
              flexible, scalable, and responsive to the needs of individuals, enterprises, and institutions.
            </p>
          </div>
        </div>
      </section>

      {/* Training Programs Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Training Programs</h2>
            <p className="text-lg text-muted-foreground">
              Hands-on digital skills training crafted by industry experts with practical, project-based learning.
            </p>
          </div>
          <div className="space-y-12">
            {trainingPrograms.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} isAlternate />
            ))}
          </div>
        </div>
      </section>

      {/* Service Programs Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Advisory & Consultancy Programs</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive support services for individuals, enterprises, and institutions seeking growth and transformation.
            </p>
          </div>
          <div className="space-y-12">
            {servicePrograms.map((program, index) => (
              <ProgramCard key={`service-${program.id}`} program={program} index={index} isAlternate />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Future?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you're an individual looking to build digital skills, an enterprise seeking growth, 
            or an institution requiring capacity building, Clisanco is your comprehensive partner.
          </p>
          <Button size="lg" asChild>
            <a href="https://forms.gle/SCvGFhuHG5DxsQxi9" target="_blank" rel="noopener noreferrer">
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;
