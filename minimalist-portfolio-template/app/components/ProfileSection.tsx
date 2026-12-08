
"use client";

import Image from "next/image";
import { useState, useEffect, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";

const ProfileSection = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Success alert auto-close
  useEffect(() => {
    if (!status || status === "closing") return;

    const timer = setTimeout(() => {
      setStatus("closing");
    }, 4500);

    return () => clearTimeout(timer);
  }, [status]);

  // Form submission
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus("");

    try {
      const visitorEmail = email.trim();
      const visitorMessage = message.trim();

      // 1. Save submission in Firebase
      await addDoc(collection(db, "visitorEmails"), {
        email: visitorEmail,
        message: visitorMessage,
        createdAt: serverTimestamp(),
      });

      // 2. Send notification through Apps Script to Resend
      await fetch(
        "https://script.google.com/macros/s/AKfycbztHnk2pxBVdk4dkvun7-KKbCTec3SmtJEmWqZV6fTnwZgCKnCGg78ng7KdpHZNTeh_7Q/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify({
            email: visitorEmail,
            message: visitorMessage,
          }),
        }
      );

      setStatus("Message submitted successfully!");
      setEmail("");
      setMessage("");

    } catch (error) {
      console.error(error);
      setStatus("Submission failed. Please try again.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full py-8 md:py-0 bg-white dark:bg-gray-900 px-6 pt-16 sm:pt-0">

      {/* FULL SCREEN LOADING OVERLAY */}
      {loading && (
        <div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black/70 backdrop-blur-md"
          role="status"
          aria-live="polite"
        >
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-white/20 border-t-blue-500" />

          <h2 className="mt-6 text-xl font-semibold text-white">
            Sending your message...
          </h2>

          <p className="mt-2 text-sm text-gray-300">
            Please wait a moment.
          </p>
        </div>
      )}

      {/* PROFILE SECTION */}
      <div className="space-y-8 text-center">

        <div className="relative w-28 md:w-40 h-28 md:h-40 mx-auto">
          <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-gray-200 dark:ring-gray-700">
            <Image
              src="/portfoliodemo/portrait.jpg"
              alt="Profile"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Nikson Will
          </h1>

          <h2 className="text-lg md:text-xl text-gray-600 dark:text-gray-400">
            Machine Learning Engineer
          </h2>

          <div className="h-px w-16 bg-gray-200 dark:bg-gray-700 mx-auto my-4" />

          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-xs mx-auto leading-relaxed">
            8+ years building machine learning models and leading engineering teams
          </p>
        </div>

        <div className="space-y-4">

          {/* CONTACT INFO */}
          <div className="flex items-center justify-center space-x-2">
            <svg
              className="w-4 h-4 text-gray-600 dark:text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>

            <a
              href="mailto:stoppedslavery@gmail.com"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              stoppedslavery@gmail.com
            </a>
          </div>

          <div className="flex items-center justify-center space-x-2">
            <svg
              className="w-4 h-4 text-gray-600 dark:text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>

            <span className="text-sm text-gray-600 dark:text-gray-400">
              San Francisco, CA
            </span>
          </div>

          {/* SOCIAL LINKS */}
          <div className="flex items-center justify-center space-x-4 pt-2">

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 1.23c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

          </div>
        </div>
      </div>

      {/* CONTACT FORM */}
      <div className="w-full max-w-md mx-auto mt-10 px-1">

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Your email
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              disabled={loading}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Your message
            </label>

            <textarea
              placeholder="Write your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
              disabled={loading}
              className="w-full resize-y rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-blue-700 hover:shadow-md active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Send Message
          </button>

        </form>
      </div>

      {/* SUCCESS / ERROR ALERT */}
      {status && (
        <div
          role="alert"
          className={`fixed right-5 top-5 z-[9999] flex items-center gap-3 rounded-xl border px-5 py-4 text-sm font-semibold shadow-xl ${
            status === "closing"
              ? "animate-[slideOut_0.5s_ease-in_forwards] border-green-200 bg-white text-green-700 dark:border-green-800 dark:bg-gray-800 dark:text-green-300"
              : status.startsWith("Submission failed")
                ? "animate-[slideIn_0.4s_ease-out] border-red-200 bg-white text-red-700 dark:border-red-800 dark:bg-gray-800 dark:text-red-300"
                : "animate-[slideIn_0.4s_ease-out] border-green-200 bg-white text-green-700 dark:border-green-800 dark:bg-gray-800 dark:text-green-300"
          }`}
          onAnimationEnd={() => {
            if (status === "closing") {
              setStatus("");
            }
          }}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
            {status.startsWith("Submission failed") ? "!" : "✓"}
          </span>

          <span className="flex-1">
            {status === "closing"
              ? "Message submitted successfully!"
              : status}
          </span>

          <button
            type="button"
            onClick={() => setStatus("closing")}
            aria-label="Close notification"
            className="ml-2 rounded-md px-2 py-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            ×
          </button>
        </div>
      )}

    </div>
  );
};

export default ProfileSection;
