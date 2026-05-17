import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  Mail,
  Phone,
  Stethoscope,
  User,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import API from "../api/axios";

function BookAppointment() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");

  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    patientName: savedUser?.name || "",
    email: savedUser?.email || "",
    phone: savedUser?.phone || "",
    service: "",
    doctor: "",
    appointmentDate: "",
    appointmentTime: "",
    message: "",
  });

  const [loadingData, setLoadingData] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const timeSlots = [
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "01:00 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
    "05:00 PM",
    "05:30 PM",
    "06:00 PM",
  ];

  const fetchInitialData = async () => {
    try {
      setLoadingData(true);

      const [servicesRes, doctorsRes] = await Promise.all([
        API.get("/services"),
        API.get("/doctors"),
      ]);

      setServices(servicesRes.data.services || []);
      setDoctors(doctorsRes.data.doctors || []);
    } catch (error) {
      console.log(error);
      setMessage("Unable to load appointment data.");
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setMessage("Please login first to book an appointment.");
      setTimeout(() => {
        navigate("/login");
      }, 1000);
      return;
    }

    try {
      setSubmitting(true);
      setMessage("");

      const res = await API.post("/appointments", formData);

      setMessage(res.data.message || "Appointment booked successfully.");

      setFormData({
        patientName: savedUser?.name || "",
        email: savedUser?.email || "",
        phone: savedUser?.phone || "",
        service: "",
        doctor: "",
        appointmentDate: "",
        appointmentTime: "",
        message: "",
      });

      setTimeout(() => {
        navigate("/my-appointments");
      }, 1200);
    } catch (error) {
      console.log(error);
      setMessage(
        error.response?.data?.message || "Failed to book appointment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-5 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-600 text-white shadow-xl shadow-blue-200">
            <CalendarDays size={32} />
          </div>

          <p className="font-bold text-blue-600">Book Appointment</p>

          <h1 className="mt-3 text-5xl font-extrabold text-slate-950">
            Schedule Your Dental Visit
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Choose your treatment, preferred doctor, date and time. Our clinic
            team will review your request and confirm your appointment.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-blue-100 md:p-10">
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-slate-950">
                Appointment Details
              </h2>
              <p className="mt-2 text-slate-500">
                Fill the form below to request your appointment.
              </p>
            </div>

            {message && (
              <div
                className={`mb-6 flex items-center gap-3 rounded-2xl px-5 py-4 text-sm font-bold ${
                  message.toLowerCase().includes("success")
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {message.toLowerCase().includes("success") ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <AlertCircle size={20} />
                )}
                {message}
              </div>
            )}

            {!token && (
              <div className="mb-6 rounded-2xl border border-yellow-200 bg-yellow-50 p-5 text-yellow-800">
                <p className="font-bold">Login required</p>
                <p className="mt-1 text-sm">
                  You need to login before booking an appointment.
                </p>
                <Link
                  to="/login"
                  className="mt-3 inline-block rounded-full bg-yellow-500 px-5 py-2 text-sm font-bold text-white"
                >
                  Login Now
                </Link>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Patient Name
                  </label>

                  <div className="relative">
                    <User
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      name="patientName"
                      placeholder="Enter patient name"
                      value={formData.patientName}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      name="phone"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Service
                  </label>

                  <div className="relative">
                    <Stethoscope
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    >
                      <option value="">
                        {loadingData ? "Loading services..." : "Select service"}
                      </option>

                      {services.map((service) => (
                        <option key={service._id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Doctor
                  </label>

                  <select
                    name="doctor"
                    value={formData.doctor}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  >
                    <option value="">Any Available Doctor</option>

                    {doctors.map((doctor) => (
                      <option key={doctor._id} value={doctor.name}>
                        {doctor.name} - {doctor.specialization}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Appointment Date
                  </label>

                  <input
                    type="date"
                    name="appointmentDate"
                    min={getTodayDate()}
                    value={formData.appointmentDate}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Time Slot
                </label>

                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
                  {timeSlots.map((time) => (
                    <label
                      key={time}
                      className={`flex cursor-pointer items-center justify-center rounded-2xl border px-4 py-3 text-sm font-bold transition ${
                        formData.appointmentTime === time
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="appointmentTime"
                        value={time}
                        checked={formData.appointmentTime === time}
                        onChange={handleChange}
                        className="hidden"
                      />
                      {time}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Message
                </label>

                <div className="relative">
                  <MessageSquare
                    size={19}
                    className="absolute left-4 top-4 text-slate-400"
                  />

                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Tell us about your dental problem..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full resize-none rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:opacity-60"
              >
                {submitting ? "Booking Appointment..." : "Book Appointment"}
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                <Clock size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold">Clinic Hours</h3>

              <div className="mt-6 space-y-4 text-sm text-slate-300">
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span>Monday - Friday</span>
                  <span className="font-bold text-white">10 AM - 7 PM</span>
                </div>

                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span>Saturday</span>
                  <span className="font-bold text-white">10 AM - 5 PM</span>
                </div>

                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-bold text-red-300">Closed</span>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-blue-100">
              <h3 className="text-2xl font-extrabold text-slate-950">
                Need urgent help?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Call our clinic directly for emergency dental pain or quick
                consultation.
              </p>

              <div className="mt-6 rounded-2xl bg-blue-50 p-5">
                <p className="text-sm font-bold text-slate-500">
                  Clinic Phone
                </p>
                <p className="mt-1 text-2xl font-extrabold text-blue-600">
                  +91 98765 43210
                </p>
              </div>

              <Link
                to="/contact"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-blue-100 px-6 py-3 font-bold text-blue-600 transition hover:bg-blue-50"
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

export default BookAppointment;