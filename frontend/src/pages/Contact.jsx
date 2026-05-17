import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  User,
  CheckCircle2,
  AlertCircle,
  Stethoscope,
} from "lucide-react";
import API from "../api/axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setResponseMessage("");

      const res = await API.post("/contact", formData);

      setResponseMessage(res.data.message || "Message sent successfully.");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.log(error);
      setResponseMessage(
        error.response?.data?.message || "Failed to send message."
      );
    } finally {
      setLoading(false);
    }
  };

  const contactCards = [
    {
      title: "Clinic Address",
      value: "Shivaji Road, Meerut, Uttar Pradesh",
      icon: MapPin,
    },
    {
      title: "Phone Number",
      value: "+91 98765 43210",
      icon: Phone,
    },
    {
      title: "Email Address",
      value: "contact@smilecare.com",
      icon: Mail,
    },
    {
      title: "Working Hours",
      value: "Mon - Sat: 10:00 AM - 7:00 PM",
      icon: Clock,
    },
  ];

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-5 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-600 text-white shadow-xl shadow-blue-200">
            <MessageSquare size={32} />
          </div>

          <p className="font-bold text-blue-600">Contact Us</p>

          <h1 className="mt-3 text-5xl font-extrabold text-slate-950">
            Get in Touch With Our Clinic
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Have a question about treatment, appointment availability, or clinic
            services? Send us a message and our team will contact you.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="bg-white px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-3xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-blue-100"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-slate-950">
                  {card.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">{card.value}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr]">
          {/* Contact Form */}
          <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-blue-100 md:p-10">
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-slate-950">
                Send Message
              </h2>

              <p className="mt-2 text-slate-500">
                Fill the form and our clinic team will respond soon.
              </p>
            </div>

            {responseMessage && (
              <div
                className={`mb-6 flex items-center gap-3 rounded-2xl px-5 py-4 text-sm font-bold ${
                  responseMessage.toLowerCase().includes("success")
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {responseMessage.toLowerCase().includes("success") ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <AlertCircle size={20} />
                )}
                {responseMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Full Name
                  </label>

                  <div className="relative">
                    <User
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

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
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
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
                    rows="6"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full resize-none rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:opacity-60"
              >
                <Send size={19} />
                {loading ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Side Info */}
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                <Stethoscope size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold">
                Visit Our Clinic
              </h3>

              <p className="mt-4 leading-7 text-slate-300">
                We provide modern dental treatment with experienced doctors,
                clean environment, and patient-friendly appointment support.
              </p>

              <div className="mt-7 space-y-4">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm font-bold text-slate-400">Address</p>
                  <p className="mt-1 font-semibold">
                    Shivaji Road, Meerut, Uttar Pradesh
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm font-bold text-slate-400">
                    Emergency Call
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-white">
                    +91 98765 43210
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-blue-100">
              <div className="flex h-72 items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-100 p-8 text-center">
                <div>
                  <MapPin className="mx-auto text-blue-600" size={44} />
                  <h3 className="mt-4 text-2xl font-extrabold text-slate-950">
                    Clinic Location
                  </h3>
                  <p className="mt-2 text-slate-600">
                    Add Google Map iframe here later when final clinic location
                    is confirmed.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-blue-600 p-8 text-white shadow-xl shadow-blue-100">
              <h3 className="text-2xl font-extrabold">Need appointment?</h3>

              <p className="mt-3 leading-7 text-blue-100">
                You can directly book your dental appointment online with your
                preferred service, doctor, date, and time.
              </p>

              <a
                href="/book-appointment"
                className="mt-6 inline-flex rounded-full bg-white px-6 py-3 font-bold text-blue-600 hover:bg-blue-50"
              >
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;