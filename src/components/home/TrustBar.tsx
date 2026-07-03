import { Award, Users, Building2, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Building2, value: "50+", label: "Clients served" },
  { icon: Users, value: "1,500+", label: "Learners trained" },
  { icon: Award, value: "12+", label: "Sector certifications" },
  { icon: ShieldCheck, value: "99.8%", label: "Managed-support uptime" },
];

const TrustBar = () => {
  return (
    <section className="py-10 border-y bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-bold leading-none">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
