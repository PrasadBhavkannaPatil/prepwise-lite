'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

interface Plan {
  id: string
  subject: string
  topics: string[]
  exam_date: string
  study_plan: string
  created_at: string
}

export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPlans()
  }, [])

  const fetchPlans = async () => {
    try {
      const { data, error } = await supabase
        .from('study_plans')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setPlans(data || [])
    } catch (error) {
      console.error('Error fetching plans:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading study plans...</div>
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Your Study Plans</h1>
        <Link 
          href="/"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Create New Plan
        </Link>
      </div>

      {plans.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No study plans yet.</p>
          <Link href="/" className="inline-block mt-4 text-blue-600 hover:underline">
            Create your first study plan →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {plans.map((plan) => (
            <div key={plan.id} className="bg-white p-6 rounded-lg shadow-md border">
              <h2 className="text-xl font-semibold text-gray-800">{plan.subject}</h2>
              <div className="text-sm text-gray-600 mt-1">
                Topics: {plan.topics.join(', ')}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                Exam Date: {new Date(plan.exam_date).toLocaleDateString()}
              </div>
              <div className="mt-4 p-4 bg-gray-50 rounded-md whitespace-pre-wrap text-gray-800">
                {plan.study_plan}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
