export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-red-600 mb-4">Contact Us</h2>
      <p className="mb-6">We would love to hear from you! Fill out the form below.</p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg"
          rows={4}
        ></textarea>
        <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700">
          Send Message
        </button>
      </form>
    </div>
  );
}
