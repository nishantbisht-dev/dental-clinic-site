import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  Smile,
  Star,
  Clock,
  Users,
  Stethoscope,
  HeartPulse,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

function Home() {
  const services = [
    {
      title: "Root Canal Treatment",
      description:
        "Painless root canal care to save infected or damaged teeth with modern dental techniques.",
      icon: HeartPulse,
    },
    {
      title: "Teeth Whitening",
      description:
        "Professional whitening treatment for a brighter, cleaner, and more confident smile.",
      icon: Sparkles,
    },
    {
      title: "Dental Implant",
      description:
        "Strong and natural-looking replacement for missing teeth with long-term comfort.",
      icon: Stethoscope,
    },
  ];

  const doctors = [
    {
      name: "Dr. Aditi Sharma",
      role: "Cosmetic Dentist",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2",
    },
    {
      name: "Dr. Rohit Mehra",
      role: "Root Canal Specialist",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d",
    },
    {
      name: "Dr. Neha Kapoor",
      role: "Orthodontist",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="absolute left-10 top-24 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl"></div>

        <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              <ShieldCheck size={17} />
              Trusted Dental Care for Your Family
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-tight text-slate-950 md:text-6xl">
              Your Smile, Our{" "}
              <span className="text-blue-600">Priority</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Book your dental appointment with experienced specialists and get
              modern, comfortable, and trusted dental care in one place.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/book-appointment"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-200 transition hover:bg-blue-700"
              >
                <CalendarDays size={20} />
                Book Appointment
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
              >
                View Services
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
              <div>
                <h3 className="text-3xl font-extrabold text-slate-950">10+</h3>
                <p className="mt-1 text-sm text-slate-500">Years Experience</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-slate-950">
                  2k+
                </h3>
                <p className="mt-1 text-sm text-slate-500">Happy Patients</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-slate-950">
                  4.9
                </h3>
                <p className="mt-1 text-sm text-slate-500">Patient Rating</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl shadow-blue-100">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09"
                alt="Dental clinic"
                className="h-[560px] w-full rounded-[1.5rem] object-cover"
              />
            </div>

            <div className="absolute -left-4 top-10 rounded-3xl bg-white p-5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-green-600">
                  <CheckCircle2 />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Painless Care</p>
                  <p className="text-sm text-slate-500">Modern treatment</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 right-4 rounded-3xl bg-white p-5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-600">
                  <Star />
                </div>
                <div>
                  <p className="font-bold text-slate-900">4.9 Rating</p>
                  <p className="text-sm text-slate-500">Trusted patients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-bold text-blue-600">Why Choose Us</p>
            <h2 className="mt-3 text-4xl font-extrabold text-slate-950">
              Dental care made simple, modern and comfortable
            </h2>
            <p className="mt-4 text-slate-600">
              We focus on expert treatment, clean clinic experience, and easy
              appointment booking.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Expert Doctors",
                desc: "Experienced specialists for advanced dental treatment.",
                icon: Users,
              },
              {
                title: "Easy Booking",
                desc: "Book appointment online in just a few simple steps.",
                icon: CalendarDays,
              },
              {
                title: "Modern Equipment",
                desc: "Clean, advanced and patient-friendly treatment setup.",
                icon: Stethoscope,
              },
              {
                title: "Comfort First",
                desc: "Gentle care focused on painless patient experience.",
                icon: Smile,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-blue-100"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-bold text-blue-600">Our Services</p>
              <h2 className="mt-3 text-4xl font-extrabold text-slate-950">
                Complete dental solutions
              </h2>
              <p className="mt-4 max-w-2xl text-slate-600">
                From regular checkups to advanced treatments, we provide
                complete dental care for every patient.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-bold text-blue-600"
            >
              View All Services <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-slate-950">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <Link
                    to="/book-appointment"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-blue-600"
                  >
                    Book Now <ArrowRight size={18} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Doctors Preview */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-bold text-blue-600">Our Specialists</p>
            <h2 className="mt-3 text-4xl font-extrabold text-slate-950">
              Meet our experienced doctors
            </h2>
            <p className="mt-4 text-slate-600">
              Our team focuses on safe treatment, clear communication, and
              comfortable dental care.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {doctors.map((doctor) => (
              <div
                key={doctor.name}
                className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100"
              >
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-80 w-full object-cover"
                />

                <div className="p-6 text-center">
                  <h3 className="text-xl font-extrabold text-slate-950">
                    {doctor.name}
                  </h3>

                  <p className="mt-2 font-semibold text-blue-600">
                    {doctor.role}
                  </p>

                  <Link
                    to="/doctors"
                    className="mt-5 inline-flex items-center justify-center rounded-full bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-600 px-8 py-14 text-white shadow-2xl shadow-blue-200 md:px-14">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="font-bold text-blue-100">Book Appointment</p>
              <h2 className="mt-3 text-4xl font-extrabold">
                Need dental care? Book your visit today.
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-blue-100">
                Choose your service, preferred doctor, date and time. Our team
                will review and confirm your appointment.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <Link
                to="/book-appointment"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-blue-600 transition hover:bg-blue-50"
              >
                <CalendarDays size={20} />
                Book Appointment
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Contact Clinic
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;