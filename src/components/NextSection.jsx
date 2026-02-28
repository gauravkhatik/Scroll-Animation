const NextSection = () => {
  return (
    <section className="min-h-screen w-screen bg-[#050505] text-white px-6 md:px-16 py-24 flex items-center justify-center">
      <div className="max-w-4xl space-y-8">
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-gray-400">
          Performance. Reliability. Experience.
        </p>

        <h2 className="text-2xl md:text-4xl font-semibold md:font-bold leading-tight">
          Designing scroll-driven experiences that feel{" "}
          <span className="text-gray-300">effortless and premium</span>.
        </h2>

        <p className="text-sm md:text-base text-gray-400 max-w-2xl">
          As you move past the hero, the experience transitions into a calm,
          content-focused layout. This section exists primarily to give scroll
          space to the hero animation while showcasing how motion and content
          can stay perfectly in sync.
        </p>

        <div className="grid gap-8 md:grid-cols-3 mt-6">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.2em] uppercase text-gray-500">
              Smooth motion
            </p>
            <p className="text-sm text-gray-300">
              Scroll-linked, scrubbed GSAP timelines for fluid, predictable
              motion.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs tracking-[0.2em] uppercase text-gray-500">
              Layout first
            </p>
            <p className="text-sm text-gray-300">
              Transform-based animation only—no layout thrashing on scroll.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs tracking-[0.2em] uppercase text-gray-500">
              Production ready
            </p>
            <p className="text-sm text-gray-300">
              Built with React, GSAP, and Tailwind CSS, ready to host on
              GitHub&nbsp;Pages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NextSection;