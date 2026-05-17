import { Link } from "react-router-dom";
import {
  CalendarDays,
  Stethoscope,
  UserRoundCheck,
  MessageSquare,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";

function AdminDashboard() {
  const cards = [
    {
      title: "Appointments",
      description: "View and manage patient appointments.",
      icon: CalendarDays,
      path: "/admin/appointments",
      bg: "bg-blue-50",
      text: "text-blue-600",
    },
    {
      title: "Services",
      description: "Add, update and delete clinic services.",
      icon: Stethoscope,
      path: "/admin/services",
      bg: "bg-green-50",
      text: "text-green-600",
    },
    {
      title: "Doctors",
      description: "Manage doctor profiles and availability.",
      icon: UserRoundCheck,
      path: "/admin/doctors",
      bg: "bg-purple-50",
      text: "text-purple-600",
    },
    {
      title: "Messages",
      description: "Read contact form inquiries from patients.",
      icon: MessageSquare,
      path: "/admin/messages",
      bg: "bg-orange-50",
      text: "text-orange-600",
    },
  ];

  return (
    <section className="bg-slate-50 px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-950 text-white shadow-xl">
            <LayoutDashboard size={32} />
          </div>

          <p className="font-bold text-blue-600">Admin Panel</p>

          <h1 className="mt-3 text-5xl font-extrabold text-slate-950">
            Clinic Dashboard
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Manage appointments, services, doctors and patient messages from one
            clean dashboard.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                to={card.path}
                className="group rounded-[2rem] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${card.bg} ${card.text}`}
                >
                  <Icon size={31} />
                </div>

                <h2 className="mt-7 text-2xl font-extrabold text-slate-950">
                  {card.title}
                </h2>

                <p className="mt-3 leading-7 text-slate-600">
                  {card.description}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 font-bold text-blue-600">
                  Manage
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 rounded-[2rem] bg-blue-600 p-8 text-white shadow-xl shadow-blue-100">
          <h2 className="text-3xl font-extrabold">Admin reminder</h2>
          <p className="mt-3 max-w-3xl leading-7 text-blue-100">
            Before final deployment, make sure admin-only backend routes are
            protected using token and admin role. Do not keep service or doctor
            creation routes public in production.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;