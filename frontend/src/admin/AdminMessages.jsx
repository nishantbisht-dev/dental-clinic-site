import { useEffect, useState } from "react";
import {
  MessageSquare,
  User,
  Phone,
  Mail,
  Trash2,
  RefreshCcw,
  AlertCircle,
  CheckCircle2,
  Eye,
  Clock,
} from "lucide-react";
import API from "../api/axios";

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const [loading, setLoading] = useState(true);
  const [readingId, setReadingId] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [responseMessage, setResponseMessage] = useState("");

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setResponseMessage("");

      const res = await API.get("/contact");

      setMessages(res.data.contacts || []);
    } catch (error) {
      console.log(error);
      setResponseMessage(
        error.response?.data?.message || "Unable to load messages."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleReadMessage = async (messageId) => {
    try {
      setReadingId(messageId);
      setResponseMessage("");

      const res = await API.get(`/contact/${messageId}`);

      setSelectedMessage(res.data.contact);

      setMessages((prev) =>
        prev.map((message) =>
          message._id === messageId ? { ...message, isRead: true } : message
        )
      );
    } catch (error) {
      console.log(error);
      setResponseMessage(
        error.response?.data?.message || "Unable to read message."
      );
    } finally {
      setReadingId("");
    }
  };

  const handleDeleteMessage = async (messageId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(messageId);
      setResponseMessage("");

      const res = await API.delete(`/contact/${messageId}`);

      setResponseMessage(res.data.message || "Message deleted successfully.");

      setMessages((prev) => prev.filter((message) => message._id !== messageId));

      if (selectedMessage?._id === messageId) {
        setSelectedMessage(null);
      }
    } catch (error) {
      console.log(error);
      setResponseMessage(
        error.response?.data?.message || "Failed to delete message."
      );
    } finally {
      setDeletingId("");
    }
  };

  const unreadCount = messages.filter((message) => !message.isRead).length;
  const readCount = messages.filter((message) => message.isRead).length;

  return (
    <section className="bg-slate-50 px-5 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-500 text-white shadow-xl shadow-orange-100">
              <MessageSquare size={32} />
            </div>

            <p className="font-bold text-blue-600">Admin Panel</p>

            <h1 className="mt-3 text-5xl font-extrabold text-slate-950">
              Contact Messages
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              View and manage patient inquiries submitted from the contact page.
            </p>
          </div>

          <button
            onClick={fetchMessages}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-bold text-slate-700 shadow-sm hover:bg-slate-100"
          >
            <RefreshCcw size={18} />
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="mb-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-slate-500">Total Messages</p>
            <h2 className="mt-2 text-4xl font-extrabold text-slate-950">
              {messages.length}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-orange-600">Unread</p>
            <h2 className="mt-2 text-4xl font-extrabold text-slate-950">
              {unreadCount}
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-green-600">Read</p>
            <h2 className="mt-2 text-4xl font-extrabold text-slate-950">
              {readCount}
            </h2>
          </div>
        </div>

        {/* Response Message */}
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

        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          {/* Messages List */}
          <div>
            <div className="mb-5">
              <h2 className="text-3xl font-extrabold text-slate-950">
                All Messages
              </h2>
              <p className="mt-1 text-slate-500">
                Latest contact messages are shown first.
              </p>
            </div>

            {loading && (
              <div className="space-y-5">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-52 animate-pulse rounded-[2rem] bg-white p-6 shadow-sm"
                  >
                    <div className="h-6 w-1/2 rounded bg-slate-200"></div>
                    <div className="mt-4 h-4 w-full rounded bg-slate-200"></div>
                    <div className="mt-3 h-4 w-5/6 rounded bg-slate-200"></div>
                    <div className="mt-6 h-12 rounded-2xl bg-slate-200"></div>
                  </div>
                ))}
              </div>
            )}

            {!loading && messages.length === 0 && (
              <div className="rounded-[2rem] border border-slate-200 bg-white p-12 text-center shadow-sm">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-orange-600">
                  <MessageSquare size={32} />
                </div>

                <h3 className="mt-5 text-2xl font-extrabold text-slate-950">
                  No messages found
                </h3>

                <p className="mt-2 text-slate-500">
                  Contact form messages will appear here.
                </p>
              </div>
            )}

            {!loading && messages.length > 0 && (
              <div className="space-y-5">
                {messages.map((message) => (
                  <div
                    key={message._id}
                    className={`rounded-[2rem] border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100 ${
                      message.isRead
                        ? "border-slate-100"
                        : "border-orange-200"
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-2xl font-extrabold text-slate-950">
                            {message.name}
                          </h3>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              message.isRead
                                ? "bg-green-50 text-green-700"
                                : "bg-orange-50 text-orange-700"
                            }`}
                          >
                            {message.isRead ? "Read" : "Unread"}
                          </span>
                        </div>

                        <p className="mt-2 line-clamp-2 leading-7 text-slate-600">
                          {message.message}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleReadMessage(message._id)}
                          disabled={readingId === message._id}
                          className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-100 disabled:opacity-60"
                        >
                          <Eye size={16} />
                          {readingId === message._id ? "Opening..." : "View"}
                        </button>

                        <button
                          onClick={() => handleDeleteMessage(message._id)}
                          disabled={deletingId === message._id}
                          className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-100 disabled:opacity-60"
                        >
                          <Trash2 size={16} />
                          {deletingId === message._id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-3 md:grid-cols-3">
                      <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                        <Mail size={18} className="text-blue-600" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold uppercase text-slate-400">
                            Email
                          </p>
                          <p className="truncate font-bold text-slate-800">
                            {message.email}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                        <Phone size={18} className="text-blue-600" />
                        <div>
                          <p className="text-xs font-bold uppercase text-slate-400">
                            Phone
                          </p>
                          <p className="font-bold text-slate-800">
                            {message.phone}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                        <Clock size={18} className="text-blue-600" />
                        <div>
                          <p className="text-xs font-bold uppercase text-slate-400">
                            Date
                          </p>
                          <p className="font-bold text-slate-800">
                            {new Date(message.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Selected Message Detail */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-blue-100 md:p-8">
              <h2 className="text-3xl font-extrabold text-slate-950">
                Message Detail
              </h2>

              <p className="mt-2 text-slate-500">
                Click View on any message to read full details.
              </p>

              {!selectedMessage ? (
                <div className="mt-8 rounded-3xl bg-slate-50 p-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-orange-600">
                    <MessageSquare size={32} />
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-slate-950">
                    No message selected
                  </h3>

                  <p className="mt-2 text-slate-500">
                    Select a message from the list to view complete information.
                  </p>
                </div>
              ) : (
                <div className="mt-8 space-y-5">
                  <div className="rounded-3xl bg-blue-50 p-5">
                    <div className="flex items-center gap-3">
                      <User className="text-blue-600" />
                      <div>
                        <p className="text-xs font-bold uppercase text-blue-500">
                          Sender
                        </p>
                        <p className="text-xl font-extrabold text-slate-950">
                          {selectedMessage.name}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                      <Mail className="text-blue-600" size={20} />
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase text-slate-400">
                          Email
                        </p>
                        <p className="break-all font-bold text-slate-800">
                          {selectedMessage.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                      <Phone className="text-blue-600" size={20} />
                      <div>
                        <p className="text-xs font-bold uppercase text-slate-400">
                          Phone
                        </p>
                        <p className="font-bold text-slate-800">
                          {selectedMessage.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                      <Clock className="text-blue-600" size={20} />
                      <div>
                        <p className="text-xs font-bold uppercase text-slate-400">
                          Submitted
                        </p>
                        <p className="font-bold text-slate-800">
                          {new Date(selectedMessage.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase text-slate-400">
                      Full Message
                    </p>

                    <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-700">
                      {selectedMessage.message}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteMessage(selectedMessage._id)}
                    disabled={deletingId === selectedMessage._id}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-50 px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-100 disabled:opacity-60"
                  >
                    <Trash2 size={17} />
                    {deletingId === selectedMessage._id
                      ? "Deleting..."
                      : "Delete This Message"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AdminMessages;