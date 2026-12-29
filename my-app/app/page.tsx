// import LearnLink from './components/LearnLink'
import LearnRouter from './components/LearnRouter'
// import LearnServerCom from './components/LearnServerCom'
import LearnClientCom from './components/LearnClientCom'
import LearnUseImage from './components/LearnUseImage'
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center">
      <section className="w-full max-w-3xl px-6">
        <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Thanks God
          </h1>

          <p className="text-gray-600 mb-8">
            Welcome to the application home page.
          </p>

          {/* <LearnLink /> */}
          <LearnRouter/>
          {/* <LearnServerCom/> */}
          <LearnClientCom/>
          <LearnUseImage/>
        </div>
      </section>
    </main>
  )
}
