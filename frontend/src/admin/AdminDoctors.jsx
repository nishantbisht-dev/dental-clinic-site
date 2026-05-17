import { useEffect, useState } from "react";
import {
  UserRoundCheck,
  Plus,
  GraduationCap,
  Clock,
  Trash2,
  RefreshCcw,
  AlertCircle,
  CheckCircle2,
  Image,
  BriefcaseBusiness,
  Stethoscope,
} from "lucide-react";
import API from "../api/axios";

function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    experience: "",
    qualification: "",
    bio: "",
    image: "",
    availableDays: "",
    availableTime: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [message, setMessage] = useState("");

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/doctors");

      setDoctors(res.data.doctors || []);
    } catch (error) {
      console.log(error);
      setMessage(error.response?.data?.message || "Unable to load doctors.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      specialization: "",
      experience: "",
      qualification: "",
      bio: "",
      image: "",
      availableDays: "",
      availableTime: "",
    });
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setMessage("");

      const payload = {
        ...formData,
        availableDays: formData.availableDays
          .split(",")
          .map((day) => day.trim())
          .filter(Boolean),
      };

      const res = await API.post("/doctors", payload);

      setMessage(res.data.message || "Doctor created successfully.");

      setDoctors((prev) => [res.data.doctor, ...prev]);

      resetForm();
    } catch (error) {
      console.log(error);
      setMessage(error.response?.data?.message || "Failed to create doctor.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteDoctor = async (doctorId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(doctorId);
      setMessage("");

      const res = await API.delete(`/doctors/${doctorId}`);

      setMessage(res.data.message || "Doctor deleted successfully.");

      setDoctors((prev) => prev.filter((doctor) => doctor._id !== doctorId));
    } catch (error) {
      console.log(error);
      setMessage(error.response?.data?.message || "Failed to delete doctor.");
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
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-purple-600 text-white shadow-xl shadow-purple-100">
              <UserRoundCheck size={32} />
            </div>

            <p className="font-bold text-blue-600">Admin Panel</p>

            <h1 className="mt-3 text-5xl font-extrabold text-slate-950">
              Manage Doctors
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Add, view and delete doctor profiles that appear on the doctors
              page.
            </p>
          </div>

          <button
            onClick={fetchDoctors}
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
          {/* Add Doctor Form */}
          <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-blue-100 md:p-8">
            <h2 className="text-3xl font-extrabold text-slate-950">
              Add Doctor
            </h2>

            <p className="mt-2 text-slate-500">
              Create a new doctor profile for the website.
            </p>

            <form onSubmit={handleAddDoctor} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Doctor Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Dr. Aditi Sharma"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Specialization
                </label>

                <div className="relative">
                  <Stethoscope
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="specialization"
                    placeholder="Cosmetic Dentist"
                    value={formData.specialization}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Experience
                  </label>

                  <div className="relative">
                    <BriefcaseBusiness
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="experience"
                      placeholder="8 Years"
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Qualification
                  </label>

                  <div className="relative">
                    <GraduationCap
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="qualification"
                      placeholder="BDS, MDS"
                      value={formData.qualification}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 py-4 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Bio
                </label>

                <textarea
                  name="bio"
                  rows="5"
                  placeholder="Write doctor profile details..."
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                ></textarea>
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

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Available Days
                </label>

                <input
                  type="text"
                  name="availableDays"
                  placeholder="Monday, Tuesday, Wednesday, Friday"
                  value={formData.availableDays}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <p className="mt-2 text-xs font-semibold text-slate-400">
                  Write days separated by comma.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Available Time
                </label>

                <div className="relative">
                  <Clock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="availableTime"
                    placeholder="10:00 AM - 5:00 PM"
                    value={formData.availableTime}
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
                {submitting ? "Adding Doctor..." : "Add Doctor"}
              </button>
            </form>
          </div>

          {/* Doctors List */}
          <div>
            <div className="mb-5">
              <h2 className="text-3xl font-extrabold text-slate-950">
                All Doctors
              </h2>
              <p className="mt-1 text-slate-500">
                Total doctors: {doctors.length}
              </p>
            </div>

            {loading && (
              <div className="grid gap-5 md:grid-cols-2">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-96 animate-pulse rounded-[2rem] bg-white p-5 shadow-sm"
                  >
                    <div className="h-52 rounded-2xl bg-slate-200"></div>
                    <div className="mt-5 h-6 w-2/3 rounded bg-slate-200"></div>
                    <div className="mt-3 h-4 w-1/2 rounded bg-slate-200"></div>
                    <div className="mt-5 h-4 w-full rounded bg-slate-200"></div>
                    <div className="mt-3 h-4 w-5/6 rounded bg-slate-200"></div>
                  </div>
                ))}
              </div>
            )}

            {!loading && doctors.length === 0 && (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
                  <UserRoundCheck size={32} />
                </div>

                <h3 className="mt-5 text-2xl font-extrabold text-slate-950">
                  No doctors found
                </h3>

                <p className="mt-2 text-slate-500">
                  Add your first doctor profile using the form.
                </p>
              </div>
            )}

            {!loading && doctors.length > 0 && (
              <div className="grid gap-5 md:grid-cols-2">
                {doctors.map((doctor) => (
                  <div
                    key={doctor._id}
                    className="overflow-hidden rounded-[2rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100"
                  >
                    <div className="h-56 bg-blue-50">
                      {doctor.image ? (
                        <img
                          src={doctor.image}
                          alt={doctor.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-blue-600">
                          <UserRoundCheck size={50} />
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-extrabold text-slate-950">
                        {doctor.name}
                      </h3>

                      <p className="mt-2 font-bold text-blue-600">
                        {doctor.specialization}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-bold text-purple-700">
                          <GraduationCap size={16} />
                          {doctor.qualification}
                        </span>

                        <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
                          <BriefcaseBusiness size={16} />
                          {doctor.experience}
                        </span>

                        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                          <Clock size={16} />
                          {doctor.availableTime || "10:00 AM - 6:00 PM"}
                        </span>
                      </div>

                      <p className="mt-5 line-clamp-3 leading-7 text-slate-600">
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

                      <button
                        onClick={() => handleDeleteDoctor(doctor._id)}
                        disabled={deletingId === doctor._id}
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:opacity-60"
                      >
                        <Trash2 size={17} />
                        {deletingId === doctor._id
                          ? "Deleting..."
                          : "Delete Doctor"}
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

export default AdminDoctors;