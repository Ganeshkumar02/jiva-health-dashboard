function StatsCard({
  title,
  value,
  icon,
}) {
  return (
    <div
      className="
        rounded-2xl
        p-5
        flex items-center justify-between
      "
    >

      <div>

        <p className="text-gray-400 text-sm">
          {title}
        </p>

        <h2
          className="
            text-3xl font-semibold
            mt-2
          "
        >
          {value}
        </h2>

      </div>

      <div
        className="
          bg-green-100
          p-4 rounded-xl
          text-[#00775C]
        "
      >
        {icon}
      </div>

    </div>
  );
}

export default StatsCard;