function Avatar() {
  return (
    <div className="relative flex h-420px w-full max-w-420px items-center justify-center">
      <div className="absolute h-72 w-72 animate-pulse rounded-full bg-purple-600/20 blur-3xl" />

      <div className="absolute h-80 w-80 rounded-full border border-purple-400/30" />

      <div className="absolute h-64 w-64 rounded-full border border-purple-400/20" />

      <div className="relative z-10 animate-[float_5s_ease-in-out_infinite] text-[190px] drop-shadow-[0_0_35px_#d878ed70]">
        👨🏻‍💻
      </div>

      <span className="absolute left-10 top-10 animate-pulse text-3xl text-purple-400">
        ✦
      </span>

      <span className="absolute right-10 top-20 animate-pulse text-3xl text-purple-400">
        ✧
      </span>

      <span className="absolute bottom-10 left-20 animate-pulse text-2xl text-purple-400">
        ✦
      </span>
    </div>
  );
}

export default Avatar;
