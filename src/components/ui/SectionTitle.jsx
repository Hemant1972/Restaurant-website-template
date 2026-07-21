function SectionTitle({
  subtitle,
  title,
  center = true,
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="font-semibold uppercase tracking-widest text-red-600">
        {subtitle}
      </p>

      <h2 className="mt-3 text-4xl font-bold text-slate-900">
        {title}
      </h2>
    </div>
  );
}

export default SectionTitle;