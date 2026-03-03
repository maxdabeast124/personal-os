import AssignmentsCard from './components/AssignmentsCard'
import ChecklistCard from './components/ChecklistCard'
import FoodLogCard from './components/FoodLogCard'
import TopBar from './components/TopBar'
import WhoopCard from './components/WhoopCard'
import { useWhoop } from './hooks/useWhoop'

function App() {
  const whoop = useWhoop()

  return (
    <div className="min-h-screen bg-bg-base text-text-primary">
      <TopBar today={whoop.today} />

      <main className="mx-auto w-full max-w-7xl px-4 py-5 md:py-6">
        <div className="grid gap-4 md:grid-cols-2">
          <WhoopCard today={whoop.today} history={whoop.history} loading={whoop.loading} />
          <ChecklistCard />
          <AssignmentsCard />
          <FoodLogCard />
        </div>
      </main>
    </div>
  )
}

export default App
