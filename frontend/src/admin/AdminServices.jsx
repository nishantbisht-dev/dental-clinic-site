import { useEffect, useState } from "react";
import {
  Stethoscope,
  Plus,
  IndianRupee,
  Clock,
  Trash2,
  RefreshCcw,
  AlertCircle,
  CheckCircle2,
  Image,
} from "lucide-react";
import API from "../api/axios";

function AdminServices() {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    duration: "",
    image: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [message, setMessage] = useState("");

  const fetchServices = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/services");

      setServices(res.data.services || []);
    } catch (error) {
      console.log(error);
      setMessage(error.response?.data?.message || "Unable to load services.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      price: "",
      duration: "",
      image: "",
    });
  };

  const handleAddService = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setMessage("");

      const payload = {
        ...formData,
        price: Number(formData.price),
      };

      const res = await API.post("/services", payload);

      setMessage(res.data.message || "Service created successfully.");

      setServices((prev) => [res.data.service, ...prev]);

      resetForm();
    } catch (error) {
      console.log(error);
      setMessage(error.response?.data?.message || "Failed to create service.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteService = async (serviceId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(serviceId);
      setMessage("");

      const res = await API.delete(`/services/${serviceId}`);

      setMessage(res.data.message || "Service deleted successfully.");

      setServices((prev) =>
        prev.filter((service) => service._id !== serviceId)
      );
    } catch (error) {
      console.log(error);
      setMessage(error.response?.data?.message || "Failed to delete service.");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <section className="bg-slate-50 px-5 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-green-600 text-white shadow-xl shadow-green-100">
              <Stethoscope size={32} />
            </div>

            <p className="font-bold text-blue-600">Admin Panel</p>

            <h1 className="mt-3 text-5xl font-extrabold text-slate-950">
              Manage Services
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Add, view and delete dental clinic services from this admin panel.
            </p>
          </div>

          <button
            onClick={fetchServices}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-bold text-slate-700 shadow-sm hover:bg-slate-100"
          >
            <RefreshCcw size={18} />
            Refresh
          </button>
        </div>

        {/* Message */}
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

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Add Service Form */}
          <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-blue-100 md:p-8">
            <h2 className="text-3xl font-extrabold text-slate-950">
              Add Service
            </h2>

            <p className="mt-2 text-slate-500">
              Create a new service that will appear on the services page.
            </p>

            <form onSubmit={handleAddService} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Service Title
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="Root Canal Treatment"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  rows="5"
                  placeholder="Write service description..."
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                ></textarea>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Price
                  </label>

                  <div className="relative">
                    <IndianRupee
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="number"
                      name="price"
                      placeholder="3500"
                      value={formData.price}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Duration
                  </label>

                  <div className="relative">
                    <Clock
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="duration"
                      placeholder="60 min"
                      value={formData.duration}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Image URL
                </label>

                <div className="relative">
                  <Image
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="image"
                    placeholder="https://images.unsplash.com/..."
                    value={formData.image}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:opacity-60"
              >
                <Plus size={19} />
                {submitting ? "Adding Service..." : "Add Service"}
              </button>
            </form>
          </div>

          {/* Services List */}
          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-950">
                  All Services
                </h2>
                <p className="mt-1 text-slate-500">
                  Total services: {services.length}
                </p>
              </div>
            </div>

            {loading && (
              <div className="grid gap-5 md:grid-cols-2">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-80 animate-pulse rounded-[2rem] bg-white p-5 shadow-sm"
                  >
                    <div className="h-40 rounded-2xl bg-slate-200"></div>
                    <div className="mt-5 h-6 w-2/3 rounded bg-slate-200"></div>
                    <div className="mt-3 h-4 w-full rounded bg-slate-200"></div>
                    <div className="mt-3 h-4 w-5/6 rounded bg-slate-200"></div>
                  </div>
                ))}
              </div>
            )}

            {!loading && services.length === 0 && (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
                  <Stethoscope size={32} />
                </div>

                <h3 className="mt-5 text-2xl font-extrabold text-slate-950">
                  No services found
                </h3>

                <p className="mt-2 text-slate-500">
                  Add your first dental service using the form.
                </p>
              </div>
            )}

            {!loading && services.length > 0 && (
              <div className="grid gap-5 md:grid-cols-2">
                {services.map((service) => (
                  <div
                    key={service._id}
                    className="overflow-hidden rounded-[2rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100"
                  >
                    <div className="h-44 bg-blue-50">
                      {service.image ? (
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-blue-600">
                          <Stethoscope size={44} />
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-extrabold text-slate-950">
                        {service.title}
                      </h3>

                      <p className="mt-3 line-clamp-3 leading-7 text-slate-600">
                        {service.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
                          <IndianRupee size={16} />
                          {service.price}
                        </span>

                        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                          <Clock size={16} />
                          {service.duration || "30 min"}
                        </span>
                      </div>

                      <button
                        onClick={() => handleDeleteService(service._id)}
                        disabled={deletingId === service._id}
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:opacity-60"
                      >
                        <Trash2 size={17} />
                        {deletingId === service._id
                          ? "Deleting..."
                          : "Delete Service"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AdminServices;