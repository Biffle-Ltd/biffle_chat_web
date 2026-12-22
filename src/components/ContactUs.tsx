import {
  AlertTriangle,
  Clock,
  Facebook,
  HelpCircle,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
  Youtube,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ContactUs = () => {
  const contactData = {
    subtitle: "We'd love to hear from you!",
    description:
      "Whether you have questions, feedback, or partnership inquiries, our team is here to help.",
    responseTime: "We'll respond within 24-48 hours!",
  };

  return (
    <div className="min-h-screen">
      <section className="hero-crazy hero-support">
        <div className="site-rail relative z-10 py-10 text-center text-white">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-white/15">
            <MessageCircle className="size-8" />
          </div>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
            Get in <span className="text-[#f5d76e]">Touch</span>
          </h1>
          <p className="mt-3 text-lg text-white/85">{contactData.subtitle}</p>
          <p className="mx-auto mt-2 max-w-2xl text-white/75">{contactData.description}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm">
            <Clock className="size-4" />
            {contactData.responseTime}
          </p>
        </div>
      </section>

      <div className="site-rail py-10">
        <Card className="mb-6 rounded-[1.5rem] border-[#eadcf6]">
          <CardContent className="p-6">
            <h2 className="mb-5 text-center font-display text-3xl font-extrabold">Follow Us</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                {
                  href: "https://www.linkedin.com/company/biffle-ai/",
                  label: "LinkedIn",
                  icon: Linkedin,
                },
                {
                  href: "https://www.facebook.com/profile.php?id=61574120158673",
                  label: "Facebook",
                  icon: Facebook,
                },
                {
                  href: "https://www.instagram.com/biffle.ai",
                  label: "Instagram",
                  icon: Instagram,
                },
                {
                  href: "https://www.youtube.com/@biffle-ai",
                  label: "YouTube",
                  icon: Youtube,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center rounded-2xl bg-[#7a2be2] px-4 py-6 text-white"
                >
                  <item.icon className="mb-2 size-7" />
                  {item.label}
                </a>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card className="rounded-[1.5rem] border-[#eadcf6]">
              <CardContent className="p-6">
                <h2 className="mb-5 font-display text-3xl font-extrabold">Contact</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  <a
                    href="mailto:social@biffle.ai"
                    className="rounded-2xl bg-[#7a2be2] p-5 text-white"
                  >
                    <Mail className="mb-2 size-5" />
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-white/80">social@biffle.ai</p>
                  </a>
                  <a
                    href="tel:+919988998987"
                    className="rounded-2xl bg-[#7a2be2] p-5 text-white"
                  >
                    <Phone className="mb-2 size-5" />
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-white/80">+91 9988998987</p>
                  </a>
                </div>
              </CardContent>
            </Card>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl bg-[#14081f] p-5 text-white">
                <Users className="mb-2 size-5" />
                <h3 className="font-semibold">Business</h3>
                <p className="mb-2 text-sm text-white/70">For partnerships & collaborations</p>
                <a href="mailto:partnerships@biffle.ai" className="text-[#f5d76e]">
                  partnerships@biffle.ai
                </a>
              </div>
              <div className="rounded-2xl bg-[#14081f] p-5 text-white">
                <AlertTriangle className="mb-2 size-5" />
                <h3 className="font-semibold">Grievance</h3>
                <p className="mb-2 text-sm text-white/70">Content-related concerns</p>
                <a href="mailto:grievance@biffle.ai" className="text-[#f5d76e]">
                  grievance@biffle.ai
                </a>
              </div>
              <div className="rounded-2xl bg-[#14081f] p-5 text-white">
                <HelpCircle className="mb-2 size-5" />
                <h3 className="font-semibold">Help</h3>
                <p className="mb-2 text-sm text-white/70">Quick answers & support</p>
                <p>Visit FAQ Section</p>
              </div>
            </div>
          </div>
          <Card className="rounded-[1.5rem] border-[#eadcf6]">
            <CardContent className="p-6">
              <h2 className="mb-5 font-display text-3xl font-extrabold">Office Address</h2>
              <div className="rounded-2xl bg-[#fbf4ff] p-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 size-5 text-[#7a2be2]" />
                  <div>
                    <h3 className="font-bold">Biffle.ai</h3>
                    <p className="mt-2 leading-relaxed text-[#3d2d52]">
                      Sofnics Tech Labs Pvt. Ltd.
                      <br />
                      3rd Floor, B-12,
                      <br />
                      Kh No.82/9, Mahavir Enclave
                      <br />
                      New Delhi, South West Delhi
                      <br />
                      Delhi - 110045, India
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-4 flex items-center gap-2 rounded-2xl bg-[#f4c8f0]/40 px-4 py-3 text-sm font-medium text-[#7a2be2]">
                <Clock className="size-4" />
                {contactData.responseTime}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
