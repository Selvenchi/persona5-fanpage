import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const characters = [
    {
      name: "Joker",
      desc: "The silent protagonist and leader of the Phantom Thieves.",
      img: "/joker.jpg",
    },
    {
      name: "Morgana",
      desc: "A mysterious companion who guides the team in the Metaverse.",
      img: "/morgana.jpg",
    },
    {
      name: "Ryuji",
      desc: "Hot-headed but loyal, always ready to fight injustice.",
      img: "/ryuji.jpg",
    },
    {
      name: "Ann",
      desc: "A caring and strong-willed member with a rebellious side.",
      img: "/ann.jpg",
    },
  ];

  const gameplay = [
    "Turn-based combat system",
    "Persona fusion mechanics",
    "Social simulation & school life",
    "Dungeon exploration in Palaces",
    "Building relationships with Confidants",
    "Stylish all-out attacks",
  ];

  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="min-h-screen relative flex items-center pt-28">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-black to-black opacity-90" />
          <div className="absolute top-0 right-0 w-[60%] h-full bg-red-600 skew-x-[-20deg] translate-x-40 opacity-20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <div>
            <div className="inline-block bg-red-600 px-4 py-2 rotate-[-2deg] mb-5">
              <p className="uppercase font-bold tracking-widest">
                Steal Your Heart
              </p>
            </div>

            <h1 className="text-6xl md:text-8xl font-black uppercase leading-none">
              Persona
              <span className="text-red-500"> 5</span>
            </h1>

            <p className="text-zinc-300 mt-6 text-lg max-w-xl leading-relaxed">
              A stylish Japanese RPG where players live the life of a student by
              day and become Phantom Thieves by night, fighting corruption in a
              supernatural world called the Metaverse.
            </p>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => {
                  navigate("/story");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-red-600 hover:bg-red-700 transition px-7 py-3 font-black uppercase rotate-[-2deg]"
              >
                Enter Metaverse
              </button>

              <button
                onClick={() => {
                  navigate("/story");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="border border-white hover:border-red-500 hover:text-red-500 transition px-7 py-3 font-black uppercase"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center">
            <div className="absolute w-[320px] h-[420px] bg-red-600 rotate-[10deg] rounded-3xl blur-2xl opacity-30" />

            <img
              src="/persona5b.jpg"
              alt="Persona 5"
              className="relative z-10 w-[400px] object-cover drop-shadow-[0_0_40px_rgba(255,0,0,0.4)]"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-28 px-6 bg-zinc-950 relative">
        <div className="absolute top-0 left-0 w-full h-4 bg-red-600 skew-y-[-1deg]" />

        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black uppercase mb-10">
            About The Game
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <img
              src="/persona5.jpg"
              alt="Persona"
              className="rounded-3xl border-4 border-red-600 shadow-2xl"
            />

            <div>
              <p className="text-zinc-300 text-lg leading-relaxed mb-5">
                Persona 5 follows a high school student known as Joker after he
                is transferred to Tokyo on probation. Alongside his friends,
                Joker forms the Phantom Thieves of Hearts, a group dedicated to
                reforming corrupt adults by infiltrating their distorted
                realities.
              </p>

              <p className="text-zinc-300 text-lg leading-relaxed">
                The game mixes dungeon crawling, turn-based combat, social
                simulation, and daily life activities into one unforgettable
                experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CHARACTERS */}
      <section className="py-28 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black uppercase mb-12">
            Phantom Thieves
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {characters.map((char) => (
              <div
                key={char.name}
                className="cursor-pointer bg-zinc-900 border-2 border-red-600 p-5 rotate-[-2deg] hover:rotate-0 hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={char.img}
                  alt={char.name}
                  className="w-full h-52 object-cover mb-4 rounded-xl object-right"
                />
                <h3 className="text-2xl font-black uppercase text-red-500">
                  {char.name}
                </h3>

                <p className="text-zinc-300 mt-2">{char.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GAMEPLAY */}
      <section className="py-28 px-6 bg-red-950/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black uppercase mb-12">
            Gameplay Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gameplay.map((item, index) => (
              <div
                key={index}
                className="bg-zinc-950 border-l-[8px] border-red-600 p-6 hover:translate-x-2 transition"
              >
                <h3 className="font-black uppercase text-xl text-red-500">
                  0{index + 1}
                </h3>

                <p className="text-zinc-300 mt-3 text-lg">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MUSIC & STYLE */}
      <section className="py-28 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-5xl font-black uppercase mb-8">
              Art Style & Music
            </h2>

            <p className="text-zinc-300 text-lg leading-relaxed mb-5">
              Persona 5 is famous for its bold red, black, and white aesthetic.
              Inspired by manga panels, graffiti, rebellion themes, and urban
              culture, every menu and animation feels stylish and energetic.
            </p>

            <p className="text-zinc-300 text-lg leading-relaxed">
              Its acid-jazz soundtrack, featuring songs like “Last Surprise” and
              “Beneath the Mask,” creates one of the most recognizable
              atmospheres in gaming.
            </p>
          </div>

          <img
            src="/persona5a.jpg"
            alt="Persona art"
            className="rounded-[2rem] border-4 border-red-600 shadow-2xl"
          />
        </div>
      </section>
    </div>
  );
}
