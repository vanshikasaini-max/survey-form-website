import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET /api/forms – list all forms with response count
export async function GET() {
  try {
    const forms = await prisma.form.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: { select: { responses: true, questions: true } },
      },
    })
    return NextResponse.json(forms)
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch forms' }, { status: 500 })
  }
}

// POST /api/forms – create a new form with questions
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { title, description, questions } = body

    if (!title || !title.trim()) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const form = await prisma.form.create({
      data: {
        title: title.trim(),
        description: description?.trim() || null,
        questions: {
          create: (questions ?? []).map((q: { type: string; label: string; required?: boolean; options?: string[] }, idx: number) => ({
            type: q.type,
            label: q.label,
            required: q.required ?? false,
            options: q.options ? JSON.stringify(q.options) : null,
            order: idx,
          })),
        },
      },
      include: { questions: true },
    })

    return NextResponse.json(form, { status: 201 })
  } catch (err) {
    console.error('CREATE FORM ERROR:', err)
    return NextResponse.json({ error: 'Failed to create form' }, { status: 500 })
  }
}
