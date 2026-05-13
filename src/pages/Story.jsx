import { motion } from "framer-motion";

export default function Story() {
  return (
    <div className="bg-black text-white min-h-screen pt-28">
      {/* HERO */}
      <section className="relative px-6 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-black to-black opacity-90" />
        <div className="absolute top-10 right-0 w-[60%] h-full bg-red-600 skew-x-[-20deg] opacity-20" />

        <div className="relative max-w-6xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl md:text-8xl font-black uppercase leading-none"
          >
            The Story
            <span className="text-red-500"> of Rebellion</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-zinc-300 text-lg max-w-2xl"
          >
            A tale of justice, corruption, and stealing distorted desires inside
            the Metaverse.
          </motion.p>
        </div>
      </section>

      {/* STORY INTRO */}
      <section className="px-6 py-20 bg-zinc-950 border-t border-red-600">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <img
            src="/persona5a.jpg"
            className="rounded-2xl border-4 border-red-600 shadow-2xl cursor-pointer hover:scale-105 transition"
          />

          <div>
            <h2 className="text-4xl font-black uppercase text-red-500 mb-4">
              A False Accusation
            </h2>

            <p className="text-zinc-300 leading-relaxed">
              A high school student is falsely accused and sent to Tokyo on
              probation. There, he discovers a hidden world beneath society —
              where corrupted desires manifest as Palaces.
            </p>

            <p className="text-zinc-300 mt-4 leading-relaxed">
              Together with allies, he becomes the leader of the Phantom
              Thieves, fighting to reform corrupt adults.
            </p>
          </div>
        </div>
      </section>

      {/* METAVERSE EXPLANATION */}
      <section className="px-6 py-24 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-black uppercase mb-10">The Metaverse</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Palaces",
                desc: "Distorted worlds born from corrupt desires.",
              },
              {
                title: "Shadows",
                desc: "Manifestations of human cognition and emotion.",
              },
              {
                title: "Treasure",
                desc: "The core desire that must be stolen to reform hearts.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ rotate: -2, scale: 1.05 }}
                className="cursor-pointer bg-zinc-900 border-2 border-red-600 p-6"
              >
                <h3 className="text-2xl font-black text-red-500 uppercase">
                  {item.title}
                </h3>
                <p className="text-zinc-300 mt-3">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PALACE ARC */}
      <section className="px-6 py-24 bg-zinc-950 border-t border-red-600">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black uppercase mb-12">
            Palace Targets
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "Kamoshida’s Castle",
                desc: "A tyrannical teacher who abuses his authority.",
                img: "/kamoshida.jpg",
              },
              {
                name: "Madarame’s Museum",
                desc: "An artist stealing the work of his students.",
                img: "/madarame.jpg",
              },
              {
                name: "Futaba’s Pyramid",
                desc: "A heart trapped in isolation and fear.",
                img: "/pyramid.jpg",
              },
              {
                name: "Shido’s Cruise Ship",
                desc: "A corrupted politician steering society.",
                img: "/shido.webp",
              },
            ].map((palace) => (
              <motion.div
                key={palace.name}
                whileHover={{ y: -8, rotate: -1 }}
                className="cursor-pointer bg-black border-l-8 border-red-600 p-6"
              >
                <img
                  src={palace.img}
                  alt={palace.name}
                  className="mb-4 rounded-xl border border-red-600"
                />
                <h3 className="text-2xl font-black text-red-500 uppercase">
                  {palace.name}
                </h3>
                <p className="text-zinc-300 mt-2">{palace.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* THEMES */}
      <section className="px-6 py-24 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black uppercase mb-10">Themes</h2>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Rebellion",
              "Justice",
              "Identity",
              "Freedom",
              "Corruption",
              "Friendship",
            ].map((theme) => (
              <span
                key={theme}
                className="cursor-pointer px-5 py-2 border-2 border-red-600 text-red-500 font-bold uppercase hover:bg-red-600 hover:text-black transition"
              >
                {theme}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-28 bg-gradient-to-br from-red-950 via-black to-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-red-600" />

        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-6xl font-black uppercase"
          >
            Will You Steal The Heart?
          </motion.h2>

          <p className="text-zinc-300 mt-6">
            Enter the Metaverse and change the world.
          </p>
        </div>
      </section>
    </div>
  );
}
