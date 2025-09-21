import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubscribed(true);
    setEmail("");
  };

  const MailIcon = (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4h16v16H4z" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  );

  return (
    <section className="py-16 bg-primary/5">
      <div className="max-w-6xl px-4 mx-auto">
        <div className="max-w-2xl mx-auto bg-white border rounded-lg">
          <div className="p-8 text-center">
            <MailIcon className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Gear Updates
            </h2>
            <p className="mb-6 text-slate-500">
              Subscribe to our newsletter and be the first to discover new
              arrivals, exclusive offers, and fragrance tips from our experts.
            </p>

            {isSubscribed ? (
              <div className="font-medium text-primary">
                Thank you for subscribing! Check your email for exclusive
                offers.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 sm:flex-row"
                noValidate
              >
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-3 text-sm bg-white border rounded-md h-11 border-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-700"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 text-white bg-button rounded-md shrink-0 h-11 hover:bg-button-hover"
                >
                  Subscribe
                </button>
              </form>
            )}

            <p className="mt-4 text-xs text-slate-500">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
