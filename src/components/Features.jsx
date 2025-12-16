const features = [
  "Fast Performance",
  "Responsive Design",
  "Modern UI",
  "Easy Deployment",
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-6 px-4 text-center">
        {features.map((feature) => (
          <div
            key={feature}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-lg">{feature}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
