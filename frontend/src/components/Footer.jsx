import { Link } from "react-router-dom";
import { Stethoscope, MapPin, Phone, Mail, Clock } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand Section */}
        <div>
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <Stethoscope size={24} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold">SmileCare</h2>
              <p className="-mt-1 text-xs text-slate-400">Dental Clinic</p>
            </div>
          </Link>

          <p className="mt-5 text-sm leading-7 text-slate-400">
            Modern dental care with expert doctors, advanced treatment, and a
            comfortable clinic experience for every patient.
          </p>

          <div className="mt-5 flex gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-slate-300 transition hover:bg-blue-600 hover:text-white">
              f
            </span>

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-slate-300 transition hover:bg-blue-600 hover:text-white">
              ig
            </span>

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-slate-300 transition hover:bg-blue-600 hover:text-white">
              x
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold">Quick Links</h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>

            <Link to="/services" className="transition hover:text-white">
              Services
            </Link>

            <Link to="/doctors" className="transition hover:text-white">
              Doctors
            </Link>

            <Link
              to="/book-appointment"
              className="transition hover:text-white"
            >
              Book Appointment
            </Link>

            <Link to="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-bold">Our Services</h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <p>Root Canal Treatment</p>
            <p>Dental Implant</p>
            <p>Teeth Whitening</p>
            <p>Braces / Orthodontics</p>
            <p>Dental Checkup</p>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-bold">Contact Info</h3>

          <div className="mt-5 flex flex-col gap-4 text-sm text-slate-400">
            <p className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-blue-500" />
              Shivaji Road, Meerut, Uttar Pradesh
            </p>

            <p className="flex gap-3">
              <Phone size={18} className="shrink-0 text-blue-500" />
              +91 98765 43210
            </p>

            <p className="flex gap-3">
              <Mail size={18} className="shrink-0 text-blue-500" />
              contact@smilecare.com
            </p>

            <p className="flex gap-3">
              <Clock size={18} className="shrink-0 text-blue-500" />
              Mon - Sat: 10:00 AM - 7:00 PM
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} SmileCare Dental Clinic. All rights
        reserved.
      </div>
    </footer>
  );
}

export default Footer;