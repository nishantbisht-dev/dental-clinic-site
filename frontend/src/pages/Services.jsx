import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, IndianRupee, Sparkles } from "lucide-react";
import API from "../api/axios";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await API.get("/services");

      setServices(res.data.services || []);
    } catch (error) {
      console.log(error);
      setError("Unable to load services. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-5 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-600 text-white shadow-xl shadow-blue-200">
            <Sparkles size={30} />
          </div>

          <p className="font-bold text-blue-600">Our Services</p>

          <h1 className="mt-3 text-5xl font-extrabold text-slate-950">
            Complete Dental Care Services
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Explore our modern dental treatments designed to keep your smile
            healthy, bright and confident.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          {loading && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-96 animate-pulse rounded-3xl bg-white p-6 shadow-sm"
                >
                  <div className="h-48 rounded-2xl bg-slate-200"></div>
                  <div className="mt-6 h-6 w-2/3 rounded bg-slate-200"></div>
                  <div className="mt-4 h-4 w-full rounded bg-slate-200"></div>
                  <div className="mt-3 h-4 w-5/6 rounded bg-slate-200"></div>
                </div>
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="rounded-3xl border border-red-100 bg-red-50 p-8 text-center">
              <h2 className="text-2xl font-bold text-red-600">Oops!</h2>
              <p className="mt-2 text-red-500">{error}</p>

              <button
                onClick={fetchServices}
                className="mt-5 rounded-full bg-red-600 px-6 py-3 font-bold text-white hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && services.length === 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">
                No services found
              </h2>
              <p className="mt-2 text-slate-500">
                Services will appear here once admin adds them.
              </p>
            </div>
          )}

          {!loading && !error && services.length > 0 && (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service._id}
                  className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-100"
                >
                  <div className="relative h-56 overflow-hidden bg-blue-50">
                    {service.image ? (
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-blue-100 text-blue-600">
                        <Sparkles size={50} />
                      </div>
                    )}

                    <div className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-600 shadow">
                      Dental Care
                    </div>
                  </div>

                  <div className="p-7">
                    <h2 className="text-2xl font-extrabold text-slate-950">
                      {service.title}
                    </h2>

                    <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                      {service.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <div className="flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
                        <IndianRupee size={16} />
                        {service.price}
                      </div>

                      <div className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                        <Clock size={16} />
                        {service.duration || "30 min"}
                      </div>
                    </div>

                    <Link
                      to="/book-appointment"
                      className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700"
                    >
                      Book Appointment
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-slate-950 px-8 py-14 text-center text-white md:px-14">
          <h2 className="text-4xl font-extrabold">
            Not sure which treatment you need?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Book a dental consultation and our doctors will guide you with the
            right treatment plan.
          </p>

          <Link
            to="/book-appointment"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
          >
            Book Consultation
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Services;