import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

// POST /api/responses
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { formId, answers } = body

    if (!formId) {
      return NextResponse.json({ error: 'formId is required' }, { status: 400 })
    }

    const form = await prisma.form.findUnique({ where: { id: formId } })
    if (!form) {
      return NextResponse.json({ error: 'Form not found' }, { status: 404 })
    }

    const response = await prisma.response.create({
      data: {
        formId,
        answers: {
          create: (answers ?? []).map((a: { questionId: string; value: string }) => ({
            questionId: a.questionId,
            value: String(a.value),
          })),
        },
      },
      include: { answers: true },
    })

    return NextResponse.json(response, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to submit response' }, { status: 500 })
  }
}
