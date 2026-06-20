import StudyForm from '@/components/StudyForm'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            PrepWise AI
          </h1>
          <p className="text-lg text-gray-600">
            Smart Study Planner - Generate personalized study schedules
          </p>
        </div>
        <StudyForm />
      </div>
    </main>
  )
}
