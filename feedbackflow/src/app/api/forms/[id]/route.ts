import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET /api/forms/[id]
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const form = await prisma.form.findUnique({
      where: { id },
      include: {
        questions: { orderBy: { order: 'asc' } },
        _count: { select: { responses: true } },
      },
    })

    if (!form) {
      return NextResponse.json({ error: 'Form not found' }, { status: 404 })
    }

    // Parse options JSON string back to array
    const formWithParsed = {
      ...form,
      questions: form.questions.map((q: { options: string | null }) => ({
        ...q,
        options: q.options ? JSON.parse(q.options) : [],
      })),
    }

    return NextResponse.json(formWithParsed)
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch form' }, { status: 500 })
  }
}

// DELETE /api/forms/[id]
export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    await prisma.form.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete form' }, { status: 500 })
  }
}
