import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Clock, Mail, MapPin } from "lucide-react";

import { InstagramIcon, WhatsAppIcon } from "@/components/site/icons";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { faqs, site } from "@/data/site";
import { submitContact } from "@/lib/forms.functions";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: pageMeta(
      "Contact Us",
      "Get in touch with Nombu Home Essentials on WhatsApp, Instagram or through our contact form, and find answers to common questions.",
    ),
  }),
  component: ContactPage,
});

type ContactInput = { name: string; email: string; phone?: string; subject?: string; message: string };

function ContactPage() {
  const send = useServerFn(submitContact);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const mutation = useMutation({
    mutationFn: (input: ContactInput) => send({ data: input }),
  });
  const sent = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const input: ContactInput = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    if (form.phone.trim()) input.phone = form.phone.trim();
    if (form.subject.trim()) input.subject = form.subject.trim();
    mutation.mutate(input);
  }

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div className="container-page py-12 md:py-20">
      <header className="max-w-2xl">
        <p className="eyebrow">We'd love to hear from you</p>
        <h1 className="mt-2 text-5xl md:text-6xl">Contact us</h1>
        <p className="mt-3 text-muted-foreground">
          The quickest way to reach us is WhatsApp. You can also send a message below.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="space-y-4">
          {site.whatsapp.map((w) => (
            <Button key={w.number} asChild variant="whatsapp" className="h-auto w-full justify-start gap-4 px-5 py-4">
              <a href={whatsappLink(w.number, `Hi ${site.name}!`)} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-7!" />
                <span className="text-left">
                  <span className="block text-xs opacity-85">{w.label}</span>
                  <span className="block text-base">WhatsApp {w.display}</span>
                </span>
              </a>
            </Button>
          ))}
          <Button asChild variant="outline" className="h-auto w-full justify-start gap-4 bg-card px-5 py-4">
            <a href={site.instagramUrl} target="_blank" rel="noreferrer">
              <InstagramIcon className="size-7!" />
              <span className="text-left">
                <span className="block text-xs text-muted-foreground">Instagram</span>
                <span className="block text-base">{site.instagramHandle}</span>
              </span>
            </a>
          </Button>

          <ul className="space-y-4 rounded-md border border-border bg-card p-5 text-sm">
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <Mail className="size-5 text-gold" aria-hidden="true" />
              <div>
                <p className="font-medium">Email</p>
                {site.email ? (
                  <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                    {site.email}
                  </a>
                ) : (
                  <p className="text-muted-foreground">[Placeholder — email address to be added]</p>
                )}
              </div>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <MapPin className="size-5 text-gold" aria-hidden="true" />
              <div>
                <p className="font-medium">Location</p>
                <p className="text-muted-foreground">{site.address ?? "[Placeholder — business location to be added]"}</p>
              </div>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <Clock className="size-5 text-gold" aria-hidden="true" />
              <div>
                <p className="font-medium">Trading hours</p>
                <p className="text-muted-foreground">{site.hours ?? "[Placeholder — trading hours to be added]"}</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="rounded-md border border-border bg-card p-6 md:p-8">
          <h2 className="text-3xl">Send us a message</h2>
          {sent ? (
            <div role="status" className="mt-6 rounded-md bg-muted p-6">
              <p className="font-display text-2xl">Thank you, your message has been received.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                For anything urgent, please message us on WhatsApp.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input id="contact-name" required maxLength={120} autoComplete="name" value={form.name} onChange={set("name")} className="h-12 text-base" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" required maxLength={200} autoComplete="email" value={form.email} onChange={set("email")} className="h-12 text-base" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-phone">Phone (optional)</Label>
                <Input id="contact-phone" type="tel" maxLength={40} autoComplete="tel" value={form.phone} onChange={set("phone")} className="h-12 text-base" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-subject">Subject (optional)</Label>
                <Input id="contact-subject" maxLength={160} value={form.subject} onChange={set("subject")} className="h-12 text-base" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" required maxLength={4000} rows={6} value={form.message} onChange={set("message")} className="text-base" />
              </div>
              {failed ? (
                <p role="alert" className="text-sm text-destructive sm:col-span-2">
                  Your message couldn't be sent. Please check your details and try again, or message us on WhatsApp.
                </p>
              ) : null}
              <Button type="submit" size="xl" disabled={mutation.isPending} className="uppercase sm:col-span-2 sm:justify-self-start">
                {mutation.isPending ? "Sending…" : "Send message"}
              </Button>
            </form>
          )}
        </div>
      </div>

      <section aria-labelledby="faq-heading" className="mx-auto mt-20 max-w-3xl">
        <p className="eyebrow text-center">Good to know</p>
        <h2 id="faq-heading" className="mt-2 text-center text-4xl md:text-5xl">
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="mt-8">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="py-5 text-left text-base">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
