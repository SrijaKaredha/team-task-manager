function Dashboard() {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold">
            Total Tasks
          </h2>

          <p className="text-4xl mt-4 text-blue-500">
            12
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold">
            Completed
          </h2>

          <p className="text-4xl mt-4 text-green-500">
            8
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold">
            Pending
          </h2>

          <p className="text-4xl mt-4 text-red-500">
            4
          </p>
        </div>

      </div>

    </div>
  )
}

export default Dashboard