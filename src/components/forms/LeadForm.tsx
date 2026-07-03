import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { submitLead } from "@/lib/leads";

interface Props {
  defaultServiceSlug?: string;
  variant?: "contact" | "quote" | "consultation";
  compact?: boolean;
}

const LeadForm = ({ defaultServiceSlug, variant = "contact", compact = false }: Props) => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: "",
    preferred_date: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitLead({
        type: variant,
        name: form.name || undefined,
        email: form.email,
        phone: form.phone || undefined,
        organization: form.organization || undefined,
        message: form.message || undefined,
        service_slug: defaultServiceSlug,
        preferred_date: form.preferred_date || undefined,
        source_page: typeof window !== "undefined" ? window.location.pathname : undefined,
      });
      toast({
        title:
          variant === "quote"
            ? "Quote request received"
            : variant === "consultation"
              ? "Consultation booked"
              : "Message sent",
        description: "Our team will get back to you within one business day.",
      });
      setForm({ name: "", email: "", phone: "", organization: "", message: "", preferred_date: "" });
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const messagePlaceholder =
    variant === "quote"
      ? "Tell us about your project — scope, timeline, budget range, and any constraints."
      : variant === "consultation"
        ? "Briefly describe what you'd like to discuss."
        : "How can we help?";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className={compact ? "space-y-4" : "grid sm:grid-cols-2 gap-4"}>
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" value={form.name} onChange={handleChange} required maxLength={200} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} required maxLength={255} />
        </div>
      </div>
      <div className={compact ? "space-y-4" : "grid sm:grid-cols-2 gap-4"}>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} maxLength={40} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="organization">Organization</Label>
          <Input id="organization" name="organization" value={form.organization} onChange={handleChange} maxLength={200} />
        </div>
      </div>
      {variant === "consultation" && (
        <div className="space-y-2">
          <Label htmlFor="preferred_date">Preferred date & time</Label>
          <Input
            id="preferred_date"
            name="preferred_date"
            type="datetime-local"
            value={form.preferred_date}
            onChange={handleChange}
          />
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="message">
          {variant === "quote" ? "Project details" : variant === "consultation" ? "What would you like to discuss?" : "Message"}
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder={messagePlaceholder}
          maxLength={5000}
          required
        />
      </div>
      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Sending…" : (
          <>
            {variant === "quote" ? "Request quote" : variant === "consultation" ? "Book consultation" : "Send message"}
            <Send className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
      <p className="text-xs text-muted-foreground">
        By submitting this form you agree to our{" "}
        <a href="/privacy" className="underline hover:text-primary">Privacy Policy</a>.
      </p>
    </form>
  );
};

export default LeadForm;
