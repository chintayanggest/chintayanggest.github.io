export default function Contact() {
  return (
    <section id="contact" className="py-16 px-6 text-center max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Contact</h2>
      <p className="text-gray-600">
        <a href="mailto:you@email.com" className="underline">you@email.com</a>
        {' · '}
        <a href="https://github.com/yourusername" className="underline">GitHub</a>
        {' · '}
        <a href="https://linkedin.com/in/yourprofile" className="underline">LinkedIn</a>
      </p>
    </section>
  );
}