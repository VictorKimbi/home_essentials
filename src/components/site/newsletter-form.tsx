import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribeNewsletter } from "@/lib/forms.functions";

export function NewsletterForm() {
  const subscribe = useServerFn(subscribeNewsletter);
  const [email, setEmail] = useState("");
  const mutation = useMutation({
    mutationFn: (value: string) => subscribe({ data: { email: value } }),
  });
  const done = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.trim()) return;
    mutation.mutate(email);
  }

  if (done) {
    return (
      <p role="status" className="rounded-md border border-border bg-card px-5 py-4 text-sm">
        Thank you — you're on the list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <Input
        id="newsletter-email"
        type="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-12 bg-card text-base sm:flex-1"
      />
      <Button type="submit" size="xl" disabled={mutation.isPending} className="shrink-0">
        {mutation.isPending ? "Subscribing…" : "Subscribe"}
      </Button>
      {failed ? (
        <p role="alert" className="text-sm text-destructive sm:basis-full">
          We couldn't save your email. Please check it and try again.
        </p>
      ) : null}
    </form>
  );
}
