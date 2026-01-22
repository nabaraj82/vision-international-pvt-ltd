import Link from "next/link";
import {
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-white text-xl font-bold mb-4">
              Vision International
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              A leading Government Approved Recruiting Agency in Nepal (Lic No.
              392/060/061). We bridge the gap between global employers and
              skilled Nepalese workforce with trust and integrity.
            </p>
            <div className="flex gap-4 pt-2">
              <SocialIcon Icon={Facebook} href="#" />
              <SocialIcon Icon={Twitter} href="#" />
              <SocialIcon Icon={Linkedin} href="#" />
              <SocialIcon Icon={Youtube} href="#" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <FooterLink href="/">Home</FooterLink>
              <FooterLink href="#about">About Us</FooterLink>
              <FooterLink href="#services">Our Services</FooterLink>
              <FooterLink href="#demands">Recent Demands</FooterLink>
              <FooterLink href="#process">Recruitment Process</FooterLink>
              <FooterLink href="#terms">Terms & Conditions</FooterLink>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Sectors</h4>
            <ul className="space-y-3">
              <FooterLink href="#">Construction & Engineering</FooterLink>
              <FooterLink href="#">Hospitality & Catering</FooterLink>
              <FooterLink href="#">Security Services</FooterLink>
              <FooterLink href="#">Factory & Manufacturing</FooterLink>
              <FooterLink href="#">Oil & Gas</FooterLink>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                <span>Patan, Lalitpur, Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-500 shrink-0" />
                <span>+977-1-5555555</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-500 shrink-0" />
                <span>info@visioninte.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()} Vision International Employment (P.)
            Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ Icon, href }: { Icon: React.ElementType; href: string }) {
  return (
    <Link
      href={href}
      className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
    >
      <Icon className="w-4 h-4" />
    </Link>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="hover:text-primary-400 transition-colors flex items-center gap-2"
      >
        <span className="w-1 h-1 rounded-full bg-primary-500"></span>
        {children}
      </Link>
    </li>
  );
}
