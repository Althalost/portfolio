import React, { useState } from "react";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(
        `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setError("There was a problem sending your message. Please try again.");
      }
    } catch (err) {
      console.error("Error sending:", err);
      setError(
        "Connection error. Please check your internet connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative flex flex-col items-center w-full pt-24 md:pt-32 pb-12 md:pb-10 bg-background overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-160 h-160 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center w-full max-w-3xl px-6 mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-medium text-primary rounded-full border border-border/50 bg-surface/30 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          Contact
        </span>

        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
          Let's <span className="bg-clip-text text-primary">Talk</span>
        </h2>
        <p className="text-lg text-muted-foreground mb-6 text-center">
          Got a project in mind or just want to connect? Send me a message.
        </p>

        <a
          href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 mb-12 text-sm font-medium border border-border rounded-xl glass text-primary hover:border-primary/40 transition-all group shadow-sm"
        >
          <svg
            className="w-4 h-4 text-primary transition-transform group-hover:scale-110"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          Open Direct Email
        </a>

        {isSuccess ? (
          <div
            role="status"
            className="w-full p-8 text-center border rounded-2xl glass border-green-500/30 bg-green-500/10 animate-fade-in"
          >
            <h3 className="text-2xl font-bold text-green-400 mb-2">
              Message Sent!
            </h3>
            <p className="text-muted-foreground">
              Thank you for reaching out. I will get back to you as soon as
              possible.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="mt-6 px-6 py-2 text-sm font-medium text-white bg-surface rounded-full hover:bg-surface/80 transition-colors"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full p-8 border rounded-2xl glass border-border bg-surface/40 backdrop-blur-md shadow-2xl shadow-black/30"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-6">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-muted-foreground ml-1"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground/50 hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-muted-foreground ml-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground/50 hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-6">
              <label
                htmlFor="message"
                className="text-sm font-medium text-muted-foreground ml-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground/50 hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 px-4 py-3 mb-6 text-sm border rounded-xl border-red-500/30 bg-red-500/10 text-red-400"
              >
                <svg
                  className="w-5 h-5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                  />
                </svg>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full group relative flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-300 bg-primary border border-primary/50 rounded-xl hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-background disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
            >
              <span className="relative flex items-center gap-2">
                {isSubmitting ? (
                  <>
                    <svg
                      className="w-5 h-5 animate-spin text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg
                      className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </form>
        )}
      </div>

      <footer className="relative mt-10 w-full text-center text-sm text-muted-foreground/60">
        <p>© {new Date().getFullYear()} Pablo López. All rights reserved.</p>
      </footer>
    </section>
  );
};
