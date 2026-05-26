import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET /api/export/[formId] – returns CSV of all responses
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ formId: string }> }
) {
  const { formId } = await params
  try {
    const form = await prisma.form.findUnique({
      where: { id: formId },
      include: {
        questions: { orderBy: { order: 'asc' } },
        responses: {
          orderBy: { createdAt: 'asc' },
          include: { answers: true },
        },
      },
    })

    if (!form) {
      return NextResponse.json({ error: 'Form not found' }, { status: 404 })
    }

    // Build CSV header
    const headers = ['Response ID', 'Submitted At', ...form.questions.map((q: { label: string }) => q.label)]
    const rows = form.responses.map((r: { id: string; createdAt: Date | string; answers: { questionId: string; value: string }[] }) => {
      const answers = form.questions.map((q: { id: string }) => {
        const ans = r.answers.find((a: { questionId: string }) => a.questionId === q.id)
        return ans ? `"${ans.value.replace(/"/g, '""')}"` : '""'
      })
      return [`"${r.id}"`, `"${new Date(r.createdAt).toISOString()}"`, ...answers].join(',')
    })

    const csv = [headers.join(','), ...rows].join('\n')

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="feedbackflow-${formId}.csv"`,
      },
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Export failed' }, { status: 500 })
  }
}
