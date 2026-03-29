export default function SectionHeader({ title, subtitle }: { title: string, subtitle?: string }) {
  const parts = title.split(" ");
  const firstPart = parts[0];
  const restPart = parts.slice(1).join(" ");

  return (
    <div className="text-center mb-16 relative">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
        <span className="text-white">{firstPart}</span>{" "}
        {restPart && <span className="text-primary">{restPart}</span>}
      </h2>
      {subtitle && <p className="text-gray-400 max-w-2xl mx-auto text-lg">{subtitle}</p>}
      <div className="w-24 h-1.5 bg-primary mx-auto mt-6 rounded-full"></div>
    </div>
  );
}
