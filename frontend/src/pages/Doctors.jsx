import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  GraduationCap,
  Stethoscope,
  Clock,
  UserRoundCheck,
  AlertCircle,
} from "lucide-react";
import API from "../api/axios";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await API.get("/doctors");

      setDoctors(res.data.doctors || []);
    } catch (error) {
      console.log(error);
      setError("Unable to load doctors. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-5 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-600 text-white shadow-xl shadow-blue-200">
            <UserRoundCheck size={32} />
          </div>

          <p className="font-bold text-blue-600">Our Doctors</p>

          <h1 className="mt-3 text-5xl font-extrabold text-slate-950">
            Meet Our Dental Specialists
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Our experienced doctors provide safe, comfortable and modern dental
            treatment with clear guidance for every patient.
          </p>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          {/* Loading Skeleton */}
          {loading && (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-[560px] animate-pulse rounded-3xl bg-white p-5 shadow-sm"
                >
                  <div className="h-72 rounded-2xl bg-slate-200"></div>
                  <div className="mt-6 h-6 w-2/3 rounded bg-slate-200"></div>
                  <div className="mt-4 h-4 w-1/2 rounded bg-slate-200"></div>
                  <div className="mt-6 h-4 w-full rounded bg-slate-200"></div>
                  <div className="mt-3 h-4 w-5/6 rounded bg-slate-200"></div>
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="rounded-3xl border border-red-100 bg-red-50 p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
                <AlertCircle />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-red-600">
                Something went wrong
              </h2>

              <p className="mt-2 text-red-500">{error}</p>

              <button
                onClick={fetchDoctors}
                className="mt-6 rounded-full bg-red-600 px-6 py-3 font-bold text-white hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && doctors.length === 0 && (
            <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
                <Stethoscope size={32} />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                No doctors found
              </h2>

              <p className="mt-2 text-slate-500">
                Doctors will appear here once admin adds them.
              </p>
            </div>
          )}

          {/* Doctors Cards */}
          {!loading && !error && doctors.length > 0 && (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {doctors.map((doctor) => (
                <div
                  key={doctor._id}
                  className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-100"
                >
                  <div className="relative h-80 overflow-hidden bg-blue-50">
                    {doctor.image ? (
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-blue-100 text-blue-600">
                        <UserRoundCheck size={60} />
                      </div>
                    )}

                    <div className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-600 shadow">
                      {doctor.experience}
                    </div>
                  </div>

                  <div className="p-7">
                    <h2 className="text-2xl font-extrabold text-slate-950">
                      {doctor.name}
                    </h2>

                    <p className="mt-2 font-bold text-blue-600">
                      {doctor.specialization}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <div className="flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-bold text-purple-700">
                        <GraduationCap size={16} />
                        {doctor.qualification}
                      </div>

                      <div className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                        <Clock size={16} />
                        {doctor.availableTime || "10:00 AM - 6:00 PM"}
                      </div>
                    </div>

                    <p className="mt-5 leading-7 text-slate-600">
                      {doctor.bio}
                    </p>

                    {doctor.availableDays?.length > 0 && (
                      <div className="mt-5">
                        <p className="text-sm font-bold text-slate-900">
                          Available Days
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {doctor.availableDays.map((day) => (
                            <span
                              key={day}
                              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600"
                            >
                              {day}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <Link
                      to="/book-appointment"
                      className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700"
                    >
                      Book With Doctor
                      <CalendarDays size={18} />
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
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-blue-600 px-8 py-14 text-center text-white shadow-2xl shadow-blue-200 md:px-14">
          <h2 className="text-4xl font-extrabold">
            Want to consult a specialist?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            Book an appointment with our dental experts and get the right
            treatment guidance for your smile.
          </p>

          <Link
            to="/book-appointment"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-blue-600 transition hover:bg-blue-50"
          >
            Book Appointment
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Doctors;