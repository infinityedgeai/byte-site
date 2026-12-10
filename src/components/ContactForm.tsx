"use client";

import React, { useState } from "react";
import * as Form from "@radix-ui/react-form";

type Status = "idle" | "submitting" | "success" | "error";

const FORM_DISABLED = true;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (FORM_DISABLED) return;
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      company: formData.get("company"), // honeypot — always empty for real users
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="h-screen flex flex-col items-center justify-center snap-start px-4 bg-background text-foreground">
      <h1 className="font-mono text-2xl font-bold mb-3 text-center">
        Reach out to us with your next <span className="text-secondary">big idea</span>
      </h1>
      <p className="mb-6 text-center text-foreground/80">
        Or email us directly at{" "}
        <a
          href="mailto:hello@byte-eng.dev"
          className="text-primary font-semibold underline-offset-4 hover:underline"
        >
          hello@byte-eng.dev
        </a>
      </p>
      <Form.Root onSubmit={handleSubmit} className="w-full max-w-3xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Form.Field name="name">
              <div className="flex flex-col gap-1">
                <Form.Label className="text-sm font-medium text-foreground">
                  Name
                </Form.Label>
                <Form.Control asChild>
                  <input
                    type="text"
                    required
                    className="w-full rounded-lg border px-3 py-2
                               bg-background text-foreground placeholder:text-foreground/50 border-foreground/20
                               focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </Form.Control>
                <Form.Message
                  match="valueMissing"
                  className="text-sm text-secondary font-semibold"
                >
                  Please enter your name
                </Form.Message>
              </div>
            </Form.Field>
            <Form.Field name="email">
              <div className="flex flex-col gap-1">
                <Form.Label className="text-sm font-medium text-foreground">
                  Email
                </Form.Label>
                <Form.Control asChild>
                  <input
                    type="email"
                    required
                    className="w-full rounded-lg border px-3 py-2
                               bg-background text-foreground placeholder:text-foreground/50 border-foreground/20
                               focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </Form.Control>
                <Form.Message match="valueMissing" className="text-sm text-secondary font-semibold">
                  Please enter your email
                </Form.Message>
                <Form.Message match="typeMismatch" className="text-sm text-secondary font-semibold">
                  Please enter a valid email
                </Form.Message>
              </div>
            </Form.Field>
          </div>

          <Form.Field name="message" className="h-full">
            <div className="flex flex-col gap-1 h-full">
              <Form.Label className="text-sm font-medium text-foreground">
                Message
              </Form.Label>
              <Form.Control asChild>
                <textarea
                  required
                  className="w-full h-full min-h-[120px] rounded-lg border px-3 py-2
                             bg-background text-foreground placeholder:text-foreground/50 border-foreground/20
                             focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </Form.Control>
              <Form.Message
                match="valueMissing"
                className="text-sm text-secondary font-semibold"
              >
                Please enter a message
              </Form.Message>
            </div>
          </Form.Field>
        </div>

        {/* Honeypot field — hidden from real users, bots tend to fill every input */}
        <div className="hidden" aria-hidden="true">
          <label>
            Company
            <input type="text" name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="mt-6 flex flex-col items-end gap-2">
          <div className="flex w-full flex-col-reverse items-stretch gap-3 md:w-auto md:flex-row md:items-center">
            <span className="text-center text-sm font-medium text-secondary">
              Under construction
            </span>
            <Form.Submit asChild>
              <button
                type="submit"
                disabled={FORM_DISABLED || status === "submitting"}
                className="w-full md:w-auto px-8 rounded-lg bg-foreground/20 py-2 text-foreground/50 font-medium cursor-not-allowed"
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </Form.Submit>
          </div>
          {status === "success" && (
            <p className="text-sm text-primary font-medium">
              Thanks — we&apos;ll be in touch shortly.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-secondary font-medium">
              Something went wrong. Please try again or email us directly.
            </p>
          )}
        </div>
      </Form.Root>
    </section>
  );
}
