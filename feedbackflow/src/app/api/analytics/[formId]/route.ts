import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET /api/analytics/[formId]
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

    const totalResponses = form.responses.length

    // Build response trend (by date)
    const trendMap: Record<string, number> = {}
    for (const r of form.responses) {
      const date = new Date(r.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })
      trendMap[date] = (trendMap[date] ?? 0) + 1
    }
    const trend = Object.entries(trendMap).map(([date, responses]) => ({ date, responses }))

    // Build rating distribution from questions of type 'rating'
    const ratingQuestions = form.questions.filter((q: { type: string }) => q.type === 'rating')
    const ratingDist: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    let ratingSum = 0
    let ratingCount = 0

    for (const rq of ratingQuestions) {
      for (const response of form.responses) {
        const ans = response.answers.find((a: { questionId: string }) => a.questionId === rq.id)
        if (ans) {
          const val = parseInt(ans.value)
          if (val >= 1 && val <= 5) {
            ratingDist[val] = (ratingDist[val] ?? 0) + 1
            ratingSum += val
            ratingCount++
          }
        }
      }
    }

    const avgRating = ratingCount > 0 ? Math.round((ratingSum / ratingCount) * 10) / 10 : null

    const ratingDistArray = Object.entries(ratingDist).map(([rating, count]) => ({
      rating: Number(rating),
      count,
    }))

    return NextResponse.json({
      formId,
      totalResponses,
      avgRating,
      trend,
      ratingDist: ratingDistArray,
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Analytics failed' }, { status: 500 })
  }
}
