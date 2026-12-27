import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Phone } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SEOHead from "@/components/SEOHead";

const faqs = [
  {
    q: "Which is a good physiotherapy clinic in Guntur?",
    a: "We Care Physiotherapy Clinic in Kothapeta, Guntur, led by Dr R Chandrakaladar and Dr M Sailaja (MPT Sports), offering physiotherapy services including back pain and sciatica care, ACL and sports injury rehabilitation, frozen shoulder treatment, dry needling, cupping therapy and IASTM. Open daily 7 AM - 11 PM, appointment required.",
  },
  {
    q: "What are the clinic timings?",
    a: "Open daily 7 AM - 11 PM; appointment required. Call 7330833964 to book.",
  },
  {
    q: "Do you treat back pain and sciatica?",
    a: "Yes, We Care Physiotherapy Clinic in Kothapeta, Guntur provides physiotherapy assessment and treatment for back pain and sciatica.",
  },
  {
    q: "Do you treat ACL and sports injuries?",
    a: "Yes, including ACL rehabilitation and sports injury physiotherapy, led by doctors with MPT Sports.",
  },
  {
    q: "Do you treat frozen shoulder?",
    a: "Yes, physiotherapy treatment for frozen shoulder is available at the clinic.",
  },
  {
    q: "Do you offer dry needling, cupping therapy and IASTM?",
    a: "Yes, dry needling, cupping therapy and IASTM are among the services offered.",
  },
  {
    q: "Where is the clinic located?",
    a: "Door No 13, 5-18, 4th Lane, near Kamaraju Diagnostic Centre, Gunturvari Thota, Kothapeta, Guntur 522001.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call 7330833964 to book. The clinic is open daily 7 AM - 11 PM and an appointment is required.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const FaqPage = () => (
  <>
    <SEOHead
      title="FAQ | We Care Physiotherapy Clinic, Guntur"
      description="Frequently asked questions about We Care Physiotherapy Clinic in Kothapeta, Guntur — timings (Open daily 7 AM - 11 PM), services, location, and how to book."
      canonical="/faq"
      jsonLd={faqJsonLd}
    />
    <section className="bg-surface-warm py-16 md:py-24">
      <div className="container max-w-4xl">
        <ScrollReveal className="text-center mb-12 md:mb-16">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">FAQ</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-foreground leading-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Quick answers about We Care Physiotherapy Clinic in Kothapeta, Guntur. Open daily 7 AM - 11 PM; appointment required.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="bg-card rounded-2xl border border-border/50 shadow-xs p-6 md:p-8">
            <Accordion type="single" collapsible defaultValue="faq-0" className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem key={item.q} value={`faq-${i}`} className={i === faqs.length - 1 ? "border-b-0" : ""}>
                  <AccordionTrigger className="text-left font-display font-semibold text-base md:text-lg text-foreground hover:text-primary hover:no-underline py-5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-5">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="mt-12">
          <div className="bg-primary/5 rounded-2xl p-8 md:p-10 text-center border border-primary/15">
            <h2 className="font-display font-bold text-2xl text-foreground mb-3">Ready to book your appointment?</h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Open daily 7 AM - 11 PM, appointment required. Call 7330833964 or visit our contact page to request a slot.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="tel:+917330833964">
                <Button size="lg" variant="outline" className="gap-2 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground">
                  <Phone className="w-4 h-4" /> Call 7330833964
                </Button>
              </a>
              <Link to="/contact">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground gap-2 shadow-lg shadow-secondary/20">
                  Book Appointment <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </>
);

export default FaqPage;