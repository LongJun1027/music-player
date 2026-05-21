import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const songs = await prisma.song.findMany();

  return NextResponse.json(songs);
}

export async function POST(req: Request) {
  const body = await req.json();

  console.log("POST BODY:", body);

  const newSong = await prisma.song.create({
    data: {
      title: body.title,
      url: body.url,
      image: body.image,
      theme: body.theme,
    },
  });

  return NextResponse.json(newSong);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.song.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}
export async function PUT(req: Request) {
  const body = await req.json();

  const { id, title, url, image, theme } = body;

  const updatedSong = await prisma.song.update({
    where: {
      id: Number(id),
    },
    data: {
      title,
      url,
      image,
      theme,
    },
  });

  return NextResponse.json(updatedSong);
}
