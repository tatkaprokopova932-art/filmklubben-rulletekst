"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type RegistrationFormProps = {
  filmNightId: number;
};

export default function RegistrationForm({
  filmNightId,
}: RegistrationFormProps) {
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          age: Number(formData.get("age")),
          filmNight: filmNightId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.errors?.[0]?.message || "Registration failed.");
        return;
      }

      setSuccess(true);
      setMessage("Thank you! Your registration was successful.");
      form.reset();
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="registration-section">
      <h2>Reserve your seat</h2>

      <form className="registration-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Full name</label>
        <input id="name" type="text" name="name" required />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" name="email" required />

        <label htmlFor="age">Age</label>
        <input id="age" type="number" name="age" min={1} required />

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register now"}
        </button>

        {message && (
          <p
            role="status"
            className={success ? "success-message" : "error-message"}
          >
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
