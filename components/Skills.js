const skills = ['Python', 'TensorFlow', 'PyTorch', 'FastAPI', 'LangChain', 'Streamlit'];

export default function Skills() {
  return (
    <section id="skills" className="py-16 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Skills</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, i) => (
          <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}