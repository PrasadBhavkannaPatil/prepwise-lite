export interface StudyPlanForm {
  subject: string
  topics: string
  examDate: string
}

export interface StudyPlan {
  id: string
  subject: string
  topics: string[]
  exam_date: string
  study_plan: string
  created_at: string
}
