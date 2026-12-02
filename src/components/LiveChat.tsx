import { useEffect, useState } from "react";
import { useForm as useFormspree } from "@formspree/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  MessageCircle,
  X,
  Send,
  Minimize2,
  Maximize2,
  Phone,
  Mail,
  MessageSquare,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const liveChatSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(25, "Phone number must be less than 25 characters"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters"),
  message: z
    .string()
    .trim()
    .min(5, "Please enter your message or query")
    .max(1000, "Message must be less than 1000 characters"),
});

type LiveChatFormValues = z.infer<typeof liveChatSchema>;

interface SubmittedEnquiry extends LiveChatFormValues {
  timestamp: Date;
}

const LiveChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<SubmittedEnquiry | null>(null);
  const { toast } = useToast();

  // Uses the same Formspree form attached to marketing@henleazetaxconsultancy.com
  const [formspreeState, submitToFormspree, resetFormspree] = useFormspree("xlgrryne");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LiveChatFormValues>({
    resolver: zodResolver(liveChatSchema),
    defaultValues: {
      phone: "",
      email: "",
      message: "",
    },
  });

  useEffect(() => {
    if (formspreeState.succeeded) {
      toast({
        title: "Enquiry Sent!",
        description: "Thank you for reaching out. Our team will get back to you shortly.",
      });
      reset();
    }
  }, [formspreeState.succeeded, toast, reset]);

  useEffect(() => {
    if (formspreeState.errors) {
      toast({
        title: "Unable to send message",
        description: "Please check your details and try again, or call +44 7949 956279.",
        variant: "destructive",
      });
    }
  }, [formspreeState.errors, toast]);

  const onSubmit = async (values: LiveChatFormValues) => {
    setSubmittedEnquiry({
      ...values,
      timestamp: new Date(),
    });

    await submitToFormspree({
      email: values.email,
      phone: values.phone,
      message: values.message,
      source: "Live Chat Widget",
      _subject: "New Live Chat Enquiry - Henleaze Tax Consultancy",
    });
  };

  const handleSendAnother = () => {
    resetFormspree();
    setSubmittedEnquiry(null);
    reset();
  };

  const showConfirmation = formspreeState.succeeded && submittedEnquiry !== null;

  return (
    <>
      {/* Floating Live Chat Trigger Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="fixed bottom-6 right-6 z-50 group flex h-14 w-14 sm:w-auto sm:px-5 items-center justify-center gap-2.5 rounded-full bg-navy text-white border border-gold/50 shadow-[0_10px_30px_rgba(15,23,42,0.3)] transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-navy-light hover:shadow-[0_12px_35px_rgba(202,169,87,0.35)]"
          aria-label="Open live chat"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy shrink-0 transition-transform duration-300 group-hover:rotate-6">
            <MessageCircle className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 border-2 border-navy" />
          </span>
          <span className="hidden sm:inline font-semibold text-sm tracking-wide pr-1">
            Live Chat
          </span>
        </button>
      )}

      {/* Live Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Henleaze Tax Consultancy Live Chat"
          className="fixed bottom-6 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] rounded-2xl bg-card shadow-[0_24px_60px_rgba(15,23,42,0.28)] border border-gold/25 overflow-hidden transition-all duration-300 animate-scale-in"
        >
          {/* Gold Top Accent */}
          <div className="h-1 w-full gold-gradient" />

          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-navy via-navy to-navy-light px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-full overflow-hidden border-2 border-gold/50 bg-gold text-navy font-display font-bold">
                  <img
                    src="/logo.jpg"
                    alt="Henleaze Tax Consultancy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-400 border-2 border-navy" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-sm sm:text-base leading-tight">
                  Henleaze Tax Consultancy
                </h3>
                <p className="text-[11px] text-gold/90 font-medium mt-0.5">
                  Live Support &bull; Fast Response
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsMinimized(!isMinimized)}
                className="rounded-full p-1.5 text-white/75 hover:bg-white/10 hover:text-white transition-colors"
                aria-label={isMinimized ? "Expand live chat" : "Minimize live chat"}
              >
                {isMinimized ? (
                  <Maximize2 className="h-4 w-4" />
                ) : (
                  <Minimize2 className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1.5 text-white/75 hover:bg-white/10 hover:text-white transition-colors"
                aria-label="Close live chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          {!isMinimized && (
            <div className="max-h-[75vh] overflow-y-auto bg-slate-50/80 p-4 space-y-4">
              {/* Welcome Bubble */}
              <div className="flex justify-start animate-fade-in">
                <div className="bg-white border border-slate-200/80 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-[92%]">
                  <p className="text-xs sm:text-sm text-navy leading-relaxed">
                    Hello! 👋 Welcome to{" "}
                    <span className="font-semibold">Henleaze Tax Consultancy</span>.
                    Please share your phone number, email and query below and our
                    advisory team will respond shortly.
                  </p>
                </div>
              </div>

              {showConfirmation ? (
                /* Confirmation State */
                <div className="space-y-3.5 animate-fade-in">
                  {/* User Sent Bubble */}
                  <div className="flex justify-end">
                    <div className="bg-navy text-white rounded-2xl rounded-br-sm px-4 py-3 shadow-sm max-w-[90%] space-y-1.5">
                      <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                        {submittedEnquiry.message}
                      </p>
                      <div className="pt-1.5 border-t border-white/15 text-[10px] text-gold-light/90 space-y-0.5">
                        <p className="truncate">{submittedEnquiry.email}</p>
                        <p>{submittedEnquiry.phone}</p>
                      </div>
                      <p className="text-[10px] text-white/60 text-right">
                        {submittedEnquiry.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>

                  {/* Automated Confirmation Reply */}
                  <div className="flex justify-start">
                    <div className="bg-white border border-gold/35 rounded-2xl rounded-bl-sm px-4 py-3.5 shadow-sm max-w-[92%]">
                      <div className="flex items-center gap-2 text-emerald-600 font-semibold text-xs sm:text-sm mb-1.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>Enquiry Sent Successfully</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        Thank you! Your message has been delivered to our team. We
                        will reply to{" "}
                        <span className="font-medium text-navy">
                          {submittedEnquiry.email}
                        </span>{" "}
                        or call{" "}
                        <span className="font-medium text-navy">
                          {submittedEnquiry.phone}
                        </span>{" "}
                        as soon as possible.
                      </p>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="pt-1 flex flex-col gap-2">
                    <Button
                      type="button"
                      onClick={handleSendAnother}
                      className="w-full h-10 bg-gold hover:bg-gold-light text-navy font-semibold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Send Another Query
                    </Button>
                    <a
                      href="tel:+447949956279"
                      className="w-full h-9 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white hover:border-gold/50 hover:text-gold text-navy text-xs font-semibold transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold" />
                      Urgent? Call +44 7949 956279
                    </a>
                  </div>
                </div>
              ) : (
                /* Contact Capture Form */
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm space-y-3.5"
                >
                  {/* Phone Field */}
                  <div>
                    <label
                      htmlFor="livechat-phone"
                      className="block text-xs font-semibold text-navy mb-1"
                    >
                      Phone Number <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                      <Input
                        id="livechat-phone"
                        type="tel"
                        placeholder="+44 7949 956279"
                        autoComplete="tel"
                        className="pl-9 h-10 text-sm bg-slate-50/70 border-slate-200 focus-visible:ring-gold focus-visible:border-gold"
                        {...register("phone")}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-[11px] text-destructive mt-1 font-medium">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label
                      htmlFor="livechat-email"
                      className="block text-xs font-semibold text-navy mb-1"
                    >
                      Email Address <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                      <Input
                        id="livechat-email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        className="pl-9 h-10 text-sm bg-slate-50/70 border-slate-200 focus-visible:ring-gold focus-visible:border-gold"
                        {...register("email")}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-[11px] text-destructive mt-1 font-medium">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Message / Query Field */}
                  <div>
                    <label
                      htmlFor="livechat-message"
                      className="block text-xs font-semibold text-navy mb-1"
                    >
                      Your Message / Query <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground pointer-events-none" />
                      <Textarea
                        id="livechat-message"
                        rows={3}
                        placeholder="Tell us how we can help with your tax or accounting..."
                        className="pl-9 min-h-[84px] resize-none text-sm bg-slate-50/70 border-slate-200 focus-visible:ring-gold focus-visible:border-gold"
                        {...register("message")}
                      />
                    </div>
                    {errors.message && (
                      <p className="text-[11px] text-destructive mt-1 font-medium">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Formspree Error Alert */}
                  {formspreeState.errors && (
                    <div className="flex items-start gap-2 rounded-xl bg-destructive/10 border border-destructive/20 p-2.5 text-xs text-destructive">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>
                        Something went wrong sending your message. Please try
                        again or call us directly.
                      </span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={formspreeState.submitting}
                    className="w-full h-11 bg-gradient-to-r from-gold to-gold-light hover:brightness-105 text-navy font-bold text-sm rounded-xl shadow-[0_4px_14px_rgba(202,169,87,0.3)] transition-all duration-200 flex items-center justify-center gap-2 border-0"
                  >
                    {formspreeState.submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <div className="flex items-center justify-center gap-1.5 pt-0.5 text-[11px] text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-gold shrink-0" />
                    <span>Direct to our Bristol tax advisory team</span>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default LiveChat;
