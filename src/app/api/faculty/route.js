import { NextResponse } from 'next/server';
import connectMongo from '../../../lib/mongodb';
import Faculty from '../../../models/Faculty';

export async function GET() {
  try {
    await connectMongo();
    const faculty = await Faculty.find({});
    return NextResponse.json(faculty);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch faculty' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectMongo();
    const data = await req.json();
    const newFaculty = await Faculty.create(data);
    return NextResponse.json(newFaculty, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add faculty' }, { status: 500 });
  }
}
