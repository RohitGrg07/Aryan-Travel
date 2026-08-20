import { useEffect, useState } from "react";
import { X, Phone, IndianRupee, Settings, Headphones } from "lucide-react";

export const ENQUIRY_PHONE = "+91 93827 63775";
export const ENQUIRY_PHONE_HREF = "tel:+919382763775";
export const ENQUIRY_EMAIL = "aryantravelgtk@gmail.com";

const steps = [
  "Tell us the details of your holiday plan.",
  "Our tour experts will customise the plan to your requirements & email you a quote with 2-3 hotel options.",
  "Select and book the best deal.",
];

const perks = [
  { icon: IndianRupee, label: "Best Price Guaranteed" },
  { icon: Settings, label: "Package Customization" },
  { icon: Headphones, label: "24x7 Trip Assistance" },
];

export function EnquiryDialog({
  open,
  onClose,
  subject,
}: {
  open: boolean;
  onClose: () => void;
  subject?: string | undefined;
}) {
  const [resultMessage, setResultMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    setResultMessage("");
    setIsSubmitting(false);

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResultMessage("Sending...");

    // FIX 1: Capture the form DOM element immediately before async operations
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    // Web3Forms Required Configurations
    formData.append("access_key", "0f9ebaad-96f9-410f-b00c-0d3715b83418");
    formData.append("subject", `Tour enquiry — ${subject ?? "Sikkim Details"}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResultMessage("Form Submitted Successfully! We will reply within a few hours.");
        // FIX 2: Safely reset using our locked form reference and optional chaining
        formElement?.reset();
      } else {
        console.error("Web3Forms Error:", data);
        setResultMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Network Error:", error);
      setResultMessage("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-foreground/40 p-4 py-10"
      role="dialog"
      aria-modal="true"
      aria-label="Tour enquiry form"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-lift)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close enquiry form"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-surface p-2 text-foreground transition-colors hover:bg-secondary"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-2">
          {/* How it works */}
          <div>
            <h3 className="text-3xl">How it works</h3>
            <ol className="mt-6 space-y-5">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Call us for details</p>
                <a href={ENQUIRY_PHONE_HREF} className="font-display text-xl">
                  {ENQUIRY_PHONE}
                </a>
              </div>
            </div>
            <a
              href={`mailto:${ENQUIRY_EMAIL}`}
              className="mt-4 inline-block text-sm font-medium text-primary"
            >
              {ENQUIRY_EMAIL}
            </a>
          </div>

          {/* Form */}
          <div>
            <h2 className="text-3xl sm:text-4xl">Get The Best Tour Packages</h2>
            {subject && (
              <p className="mt-2 text-sm text-muted-foreground">Enquiring about: {subject}</p>
            )}

            <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" required />
              <Field label="City" name="city" />
              <Field label="Number of rooms" name="rooms" type="number" min={1} />
              <Field label="Arrival date" name="arrival" type="date" />

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-lg bg-primary px-8 py-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {isSubmitting ? "Sending..." : "Submit"}
                </button>

                {resultMessage && (
                  <p className="mt-3 text-sm font-medium text-primary">{resultMessage}</p>
                )}
              </div>
            </form>

            <div className="mt-8 border-t border-border pt-6">
              <p className="font-display text-lg">Why travel with us?</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {perks.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  min,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  min?: number;
}) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        min={min}
        className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm font-normal normal-case tracking-normal text-foreground outline-none transition-colors focus:border-primary"
      />
    </label>
  );
}
