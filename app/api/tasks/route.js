import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Task from '@/models/Task';
import dbConnect from '@/lib/mongodb';

export async function GET() {
  await dbConnect();
  const tasks = await Task.find({});
  return NextResponse.json(tasks);
}

export async function POST(req) {
  await dbConnect();
  const { title, description } = await req.json();
  const newTask = await Task.create({ title, description }); // Now includes description
  return NextResponse.json(newTask, { status: 201 });
}

export async function PUT(req) {
  await dbConnect();
  const { id, title, description } = await req.json();
  const updatedTask = await Task.findByIdAndUpdate(id, { title, description }, { new: true });
  return NextResponse.json(updatedTask);
}

export async function DELETE(req) {
  await dbConnect();
  const { id } = await req.json();
  await Task.findByIdAndDelete(id);
  return NextResponse.json({ message: 'Task deleted' });
}
