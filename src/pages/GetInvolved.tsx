import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, GraduationCap, Users, Mail, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import heroImage from "@/assets/vacancies/hero-careers.jpg";
import webDevImage from "@/assets/vacancies/web-dev.jpg";
import kidsCodingImage from "@/assets/vacancies/kids-coding.jpg";
import communicationsImage from "@/assets/vacancies/communications.jpg";

const vacancies = [
  {
    id: 1,
    title: "Web Development Trainers",
    positions: 2,
    icon: Briefcase,
    image: webDevImage,
    responsibilities: [
      "Deliver comprehensive training sessions on front-end and back-end web technologies.",
      "Develop and update curriculum materials, including lesson plans, coding exercises, and project-based learning resources.",
      "Mentor students through hands-on projects and provide technical support for coding challenges.",
      "Evaluate student performance and provide constructive feedback on assignments and projects."
    ],
    requirements: [
      "Diploma or Degree in Computer Science, Information Technology, or a related field.",
      "Minimum of 1 year of professional experience in web development or training.",
      "Strong proficiency in HTML, CSS, JavaScript, and modern frameworks (e.g., React, Vue, Angular).",
      "Certification in web development or related technologies is an added advantage."
    ]
  },
  {
    id: 2,
    title: "Kids Coding Trainers",
    positions: 20,
    icon: GraduationCap,
    image: kidsCodingImage,
    responsibilities: [
      "Facilitate engaging and interactive coding lessons for children using block-based and beginner-friendly languages (e.g., Scratch, Python, Roblox).",
      "Create a fun, safe, and interactive learning environment that fosters creativity and problem-solving.",
      "Simplify complex logical and programming concepts into age-appropriate activities.",
      "Communicate student progress to parents and maintain effective classroom management."
    ],
    requirements: [
      "Diploma or Degree in ICT, Education, Computer Science, or a related field.",
      "At least 1 year of coding experience or experience in an educational setting.",
      "Strong facilitation, storytelling, and communication skills, with a passion for child development.",
      "Certification in coding or digital skills is an added advantage."
    ]
  },
  {
    id: 3,
    title: "Communication Lead",
    positions: 1,
    icon: Users,
    image: communicationsImage,
    responsibilities: [
      "Develop and execute organizational communication and public engagement strategies.",
      "Manage all social media platforms, including content creation, scheduling, and community engagement.",
      "Draft press releases, success stories, and internal newsletters to enhance organizational visibility.",
      "Coordinate with external media and partners to ensure consistent brand messaging."
    ],
    requirements: [
      "Diploma or Degree in Communication, Marketing, Public Relations, or a related field.",
      "Minimum of 1 year of relevant experience in corporate communications or digital marketing.",
      "Excellent creative writing, interpersonal, and coordination skills.",
      "Certification in communication or digital marketing is an added advantage."
    ]
  }
];

const GetInvolved = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
        </div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <Badge variant="secondary" className="mb-4 text-sm">
            We're Hiring!
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Join Our Team
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-8">
            Be part of a dynamic team shaping the future of technology education in Kenya. 
            We're looking for passionate individuals to join Clisanco Technologies Limited.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 text-white/90">
              <MapPin className="h-5 w-5" />
              <span>Kisumu, Kenya</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <Calendar className="h-5 w-5" />
              <span>Deadline: 3rd February 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Why Work With Us?</h2>
            <p className="text-muted-foreground text-lg">
              At Clisanco Technologies Limited, we believe in empowering both our students and our team members. 
              Join us to make a meaningful impact in technology education while growing your career in a supportive 
              and innovative environment.
            </p>
          </div>
        </div>
      </section>

      {/* Vacancies Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Current Openings</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our available positions and find the perfect opportunity to contribute to our mission.
            </p>
          </div>

          <div className="space-y-12">
            {vacancies.map((vacancy, index) => (
              <Card key={vacancy.id} className="overflow-hidden border-none shadow-lg">
                <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Image Section */}
                  <div className={`relative h-64 md:h-auto min-h-[300px] ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                    <img 
                      src={vacancy.image} 
                      alt={vacancy.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/20" />
                    <div className="absolute bottom-4 left-4 md:hidden">
                      <Badge className="bg-primary text-white">
                        {vacancy.positions} {vacancy.positions === 1 ? 'Position' : 'Positions'}
                      </Badge>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className={`p-6 md:p-8 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <vacancy.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl md:text-2xl">{vacancy.title}</CardTitle>
                          <CardDescription className="hidden md:block">
                            {vacancy.positions} {vacancy.positions === 1 ? 'Position Available' : 'Positions Available'}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge className="hidden md:flex bg-primary/10 text-primary hover:bg-primary/20">
                        {vacancy.positions} {vacancy.positions === 1 ? 'Position' : 'Positions'}
                      </Badge>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-primary" />
                          Roles & Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {vacancy.responsibilities.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-primary" />
                          Requirements
                        </h4>
                        <ul className="space-y-2">
                          {vacancy.requirements.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Mail className="h-12 w-12 mx-auto mb-4 opacity-90" />
            <h2 className="text-3xl font-bold mb-4">How to Apply</h2>
            <p className="text-lg opacity-90 mb-6">
              Submit an updated CV and Cover Letter clearly indicating the position you are applying for.
            </p>
            <div className="bg-white/10 rounded-lg p-6 mb-8">
              <p className="text-xl font-semibold mb-2">
                Send your application to:
              </p>
              <a 
                href="mailto:hr@clisancotechnologies.org" 
                className="text-2xl font-bold hover:underline"
              >
                hr@clisancotechnologies.org
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span className="font-semibold">Deadline: 3rd February 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>Kisumu, Kenya</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Not Finding Your Fit?</h2>
            <p className="text-muted-foreground mb-6">
              We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <Button asChild size="lg">
              <a href="mailto:info@clisancotechnologies.org">
                Contact Us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GetInvolved;
