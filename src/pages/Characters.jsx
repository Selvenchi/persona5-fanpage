import { motion } from "framer-motion";

export default function Characters() {
  const characters = [
    {
      name: "Joker",
      role: "Leader of the Phantom Thieves",
      desc: "A quiet but determined student who leads the rebellion against corruption.",
      img: "/joker.jpg",
    },
    {
      name: "Morgana",
      role: "Navigator / Support",
      desc: "A mysterious cat-like guide who teaches the team about the Metaverse.",
      img: "/morgana.jpg",
    },
    {
      name: "Ryuji Sakamoto",
      role: "Melee Specialist",
      desc: "A loud but loyal fighter who hates injustice more than anything.",
      img: "/ryuji.jpg",
    },
    {
      name: "Ann Takamaki",
      role: "Magic / Charm User",
      desc: "A kind-hearted model who fights for freedom and self-worth.",
      img: "/ann.jpg",
    },
    {
      name: "Yusuke Kitagawa",
      role: "Art-Based Combat",
      desc: "An eccentric artist who seeks truth through beauty and expression.",
      img: "/yusuke.jpg",
    },
    {
      name: "Makoto Niijima",
      role: "Tactical Strategist",
      desc: "A disciplined student council president with sharp intellect.",
      img: "/makoto.jpg",
    },
    {
      name: "Futaba Sakura",
      role: "Hacker / Navigator",
      desc: "A genius shut-in who supports the team through tech and analysis.",
      img: "/futaba.jpg",
    },
    {
      name: "Haru Okumura",
      role: "Grenade / Support",
      desc: "A gentle heiress who breaks free from her controlled life.",
      img: "/haru.jpg",
    },
    {
      name: "Kasumi",
      role: "Support / Physical Attacker",
      desc: "A disciplined and graceful gymnast who strives for perfection.",
      img: "/kasumi.jpg",
    },
  ];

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
            className="text-6xl md:text-8xl font-black uppercase leading-none"
          >
            Phantom
            <span className="text-red-500"> Thieves</span>
          </motion.h1>

          <p className="mt-6 text-zinc-300 text-lg max-w-2xl">
            Meet the members who fight corruption inside the Metaverse.
          </p>
        </div>
      </section>

      {/* CHARACTER GRID */}
      <section className="px-6 py-24 bg-zinc-950 border-t border-red-600">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black uppercase mb-12 text-red-500">
            Characters
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {characters.map((char, index) => (
              <motion.div
                key={char.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ rotate: -1, scale: 1.03 }}
                className="cursor-pointer bg-black border-2 border-red-600 p-5 relative overflow-hidden"
              >
                {/* red accent slash */}
                <div className="absolute top-0 right-0 w-20 h-full bg-red-600 opacity-20 skew-x-[-20deg]" />

                <img
                  src={char.img}
                  alt={char.name}
                  className="w-full h-48 object-cover rounded-xl border border-red-600 mb-4"
                />

                <h3 className="text-2xl font-black uppercase text-red-500">
                  {char.name}
                </h3>

                <p className="text-sm text-zinc-400 uppercase mt-1">
                  {char.role}
                </p>

                <p className="text-zinc-300 mt-3 leading-relaxed">
                  {char.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="px-6 py-24 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black uppercase mb-6">
            United as Phantom Thieves
          </h2>

          <p className="text-zinc-300 leading-relaxed">
            Each member brings unique abilities, but together they challenge
            corruption and reshape society through rebellion inside the
            Metaverse.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {["Rebellion", "Trust", "Freedom", "Justice"].map((t) => (
              <span
                key={t}
                className="cursor-pointer px-5 py-2 border-2 border-red-600 text-red-500 font-bold uppercase hover:bg-red-600 hover:text-black transition"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28 bg-gradient-to-br from-red-950 via-black to-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-red-600" />

        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-6xl font-black uppercase"
          >
            Join the Phantom Thieves
          </motion.h2>

          <p className="text-zinc-300 mt-6">
            Every heart has a shadow worth stealing.
          </p>
        </div>
      </section>
    </div>
  );
}
