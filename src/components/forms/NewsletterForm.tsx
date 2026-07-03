import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { submitLead } from "@/lib/leads";
import { Mail } from "lucide-react";

const NewsletterForm = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitLead({ type: "newsletter", email, source_page: window.location.pathname });
      toast({ title: "Subscribed", description: "Thanks — we'll keep you posted." });
      setEmail("");
    } catch (err) {
      toast({
        title: "Could not subscribe",
        description: err instanceof Error ? err.message : "Try again shortly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@work.com"
          required
          maxLength={255}
          className="pl-9"
        />
      </div>
      <Button type="submit" disabled={submitting}>
        {submitting ? "…" : "Subscribe"}
      </Button>
    </form>
  );
};

export default NewsletterForm;
