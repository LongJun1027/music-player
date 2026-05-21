import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const songs = [
  {
    title: "Jazz Vibes 🎷",
    url: "/audio/Laundry.mp3",
    theme: "from-purple-900 to-black",
    image: "/image/1.pic.jpg",
  },

  {
    title: "LoFi Chill 🌙",
    url: "/audio/1.mp3",
    theme: "from-blue-900 to-black",
    image: "/image/2.pic.jpg",
  },

  {
    title: "Focus Vibes 🧠",
    url: "/audio/Morning Routine.mp3",
    theme: "from-red-900 to-black",
    image: "/image/3.pic.jpg",
  },

  {
    title: "jazz hippop",
    url: "/audio/3.mp3",
    theme: "from-green-900 to-black",
    image: "/image/4.pic.jpg",
  },
];

async function main() {
  for (const song of songs) {
    await prisma.song.create({
      data: song,
    });
  }

  console.log("Songs inserted!");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
