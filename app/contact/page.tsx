export default function ContactPage() {
  return (
    <section className="space-y-8 max-w-2xl mx-auto">
      {/* TITLE */}
      <h1 className="text-4xl fancy-title font-bold">Contact</h1>

      {/* CONTACT FORM */}
      <form
        action="https://formspree.io/f/myzvzajg"
        method="POST"
        className="space-y-6 bg-white border border-[#DED6CC] rounded-2xl p-8 shadow-sm"
      >
        {/* NAME */}
        <div>
          <label className="block mb-2 text-sm fancy-title">Name</label>
          <input
            name="name"
            required
            className="w-full rounded-xl border border-[#DED6CC] bg-[#F7F4EF] px-4 py-3 text-sm"
          />
        </div>

        {/* EMAIL */}
        <div>
          <label className="block mb-2 text-sm fancy-title">Email</label>
          <input
            name="email"
            type="email"
            required
            className="w-full rounded-xl border border-[#DED6CC] bg-[#F7F4EF] px-4 py-3 text-sm"
          />
        </div>

        {/* MESSAGE */}
        <div>
          <label className="block mb-2 text-sm fancy-title">Message</label>
          <textarea
            name="message"
            rows={5}
            required
            className="w-full rounded-xl border border-[#DED6CC] bg-[#F7F4EF] px-4 py-3 text-sm"
          />
        </div>

        {/* SEND BUTTON */}
        <button
          type="submit"
          className="w-full rounded-xl bg-[#C3B5A4] text-white py-3 text-sm fancy-title tracking-wide hover:opacity-90 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}