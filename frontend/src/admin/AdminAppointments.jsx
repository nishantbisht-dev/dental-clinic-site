import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  User,
  Phone,
  Mail,
  Stethoscope,
  RefreshCcw,
  AlertCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import API from "../api/axios";

function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/appointments");

      setAppointments(res.data.appointments || []);
    } catch (error) {
      console.log(error);
      setMessage(
        error.response?.data?.message || "Unable to load appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const getStatusStyle = (status) => {
    if (status === "confirmed") {
      return "bg-green-50 text-green-700 border-green-100";
    }

    if (status === "cancelled") {
      return "bg-red-50 text-red-700 border-red-100";
    }

    if (status === "completed") {
      return "bg-blue-50 text-blue-700 border-blue-100";
    }

    return "bg-yellow-50 text-yellow-700 border-yellow-100";
  };

  const getStatusIcon = (status) => {
    if (status === "confirmed") {
      return <CheckCircle2 size={17} />;
    }

    if (status === "cancelled") {
      return <XCircle size={17} />;
    }

    if (status === "completed") {
      return <CheckCircle2 size={17} />;
    }

    return <Clock size={17} />;
  };

  const handleStatusChange = async (appointmentId, status) => {
    try {
      setUpdatingId(appointmentId);
      setMessage("");

      const res = await API.put(`/appointments/status/${appointmentId}`, {
        status,
      });

      setMessage(res.data.message || "Appointment status updated.");

      setAppointments((prev) =>
        prev.map((appointment) =>
          appointment._id === appointmentId
            ? { ...appointment, status }
            : appointment
        )
      );
    } catch (error) {
      console.log(error);
      setMessage(
        error.response?.data?.message || "Failed to update appointment status."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const totalAppointments = appointments.length;
  const pendingAppointments = appointments.filter(
    (item) => item.status === "pending"
  ).length;
  const confirmedAppointments = appointments.filter(
    (item) => item.status === "confirmed"
  ).length;
  const completedAppointments = appointments.filter(
    (item) => item.status === "completed"
  ).length;

  return (
    <section className="bg-slate-50 px-5 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-600 text-white shadow-xl shadow-blue-100">
              <CalendarDays size={32} />
            </div>

            <p className="font-bold text-blue-600">Admin Panel</p>

            <h1 className="mt-3 text-5xl font-extrabold text-slate-950">
              Manage Appointments
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              View all patient appointment requests and update their booking
              status.
            </p>
          </div>

          <button
            onClick={fetchAppointments}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-bold text-slate-700 shadow-sm hover:bg-slate-100"
          >
            <RefreshCcw size={18} />
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="mb-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Total</p>
            <h2 className="mt-2 text-4xl font-extrabold text-slate-950">
              {totalAppointments}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-yellow-600">Pending</p>
            <h2 className="mt-2 text-4xl font-extrabold text-slate-950">
              {pendingAppointments}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-green-600">Confirmed</p>
            <h2 className="mt-2 text-4xl font-extrabold text-slate-950">
              {confirmedAppointments}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-blue-600">Completed</p>
            <h2 className="mt-2 text-4xl font-extrabold text-slate-950">
              {completedAppointments}
            </h2>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-6 flex items-center gap-3 rounded-2xl px-5 py-4 text-sm font-bold ${
              message.toLowerCase().includes("updated")
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {message.toLowerCase().includes("updated") ? (
              <CheckCircle2 size={20} />
            ) : (
              <AlertCircle size={20} />
            )}
            {message}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="grid gap-6 lg:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-[2rem] bg-white p-7 shadow-sm"
              >
                <div className="h-7 w-1/2 rounded bg-slate-200"></div>
                <div className="mt-5 h-4 w-full rounded bg-slate-200"></div>
                <div className="mt-3 h-4 w-5/6 rounded bg-slate-200"></div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="h-16 rounded-2xl bg-slate-200"></div>
                  <div className="h-16 rounded-2xl bg-slate-200"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && appointments.length === 0 && (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
              <CalendarDays size={32} />
            </div>

            <h2 className="mt-5 text-2xl font-extrabold text-slate-950">
              No appointments found
            </h2>

            <p className="mt-3 text-slate-500">
              Patient appointment requests will appear here.
            </p>
          </div>
        )}

        {/* Appointment Cards */}
        {!loading && appointments.length > 0 && (
          <div className="grid gap-6 lg:grid-cols-2">
            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                className="rounded-[2rem] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100 md:p-8"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-950">
                      {appointment.service}
                    </h3>

                    <p className="mt-2 font-semibold text-blue-600">
                      {appointment.doctor || "Any Available Doctor"}
                    </p>
                  </div>

                  <div
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold capitalize ${getStatusStyle(
                      appointment.status
                    )}`}
                  >
                    {getStatusIcon(appointment.status)}
                    {appointment.status}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                    <CalendarDays className="text-blue-600" size={21} />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-400">
                        Date
                      </p>
                      <p className="font-bold text-slate-800">
                        {appointment.appointmentDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                    <Clock className="text-blue-600" size={21} />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-400">
                        Time
                      </p>
                      <p className="font-bold text-slate-800">
                        {appointment.appointmentTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                    <User className="text-blue-600" size={21} />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-400">
                        Patient
                      </p>
                      <p className="font-bold text-slate-800">
                        {appointment.patientName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                    <Phone className="text-blue-600" size={21} />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-400">
                        Phone
                      </p>
                      <p className="font-bold text-slate-800">
                        {appointment.phone}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                  <Mail className="text-blue-600" size={21} />
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-400">
                      Email
                    </p>
                    <p className="font-bold text-slate-800">
                      {appointment.email}
                    </p>
                  </div>
                </div>

                {appointment.message && (
                  <div className="mt-4 rounded-2xl bg-blue-50 p-4">
                    <p className="text-xs font-bold uppercase text-blue-500">
                      Patient Message
                    </p>
                    <p className="mt-2 leading-7 text-slate-700">
                      {appointment.message}
                    </p>
                  </div>
                )}

                <div className="mt-6">
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Update Status
                  </label>

                  <select
                    value={appointment.status}
                    disabled={updatingId === appointment._id}
                    onChange={(e) =>
                      handleStatusChange(appointment._id, e.target.value)
                    }
                    className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 font-semibold outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="completed">Completed</option>
                  </select>

                  {updatingId === appointment._id && (
                    <p className="mt-2 text-sm font-semibold text-blue-600">
                      Updating status...
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminAppointments;