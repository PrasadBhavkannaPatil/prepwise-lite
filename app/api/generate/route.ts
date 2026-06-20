import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  console.log('API called!')
  try {
    const { subject, topics, examDate } = await request.json()
    console.log('Received:', { subject, topics, examDate })

    // Validate input
    if (!subject || !topics || !examDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Limit topics to 5
    const limitedTopics = topics.slice(0, 5)
    
    // Calculate days
    const examDateObj = new Date(examDate)
    const today = new Date()
    const daysUntilExam = Math.ceil((examDateObj.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    if (daysUntilExam < 0) {
      return NextResponse.json(
        { error: 'Exam date must be in the future' },
        { status: 400 }
      )
    }

    // SHORTER PROMPT
    const prompt = `Create a daily study plan for ${subject}. Topics: ${limitedTopics.join(', ')}. Days: ${daysUntilExam}. Provide a brief day-by-day schedule.`

    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'groq/compound-mini',
        messages: [
          { role: 'system', content: 'You are a helpful study planner. Keep responses brief and practical.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 500,  // ← Reduced to 500
      }),
    })

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text()
      console.error('Groq API Error:', errorText)
      return NextResponse.json(
        { error: 'Failed to generate study plan' },
        { status: 500 }
      )
    }

    const groqData = await groqResponse.json()
    const studyPlan = groqData.choices[0]?.message?.content || ''

    // Save to Supabase
    const { data, error } = await supabase
      .from('study_plans')
      .insert({
        subject,
        topics: limitedTopics,
        exam_date: examDate,
        study_plan: studyPlan,
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase Error:', error)
      return NextResponse.json(
        { error: 'Failed to save study plan' },
        { status: 500 }
      )
    }

    console.log('Success! Data saved:', data)
    return NextResponse.json({ success: true, data })
  } catch (error: any) {
    console.error('Server Error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    )
  }
}