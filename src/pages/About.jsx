function About() {
  return (
    <div className="p-8">
      <h2 className="mb-6 text-3xl font-bold">About Me</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg bg-white p-6 text-gray-900 shadow">
          <h3 className="text-xl font-bold">Hobbies</h3>
          <p className="mt-2 text-gray-600">I love to travel, hike, and try new foods!</p>
        </div>
        <div className="rounded-lg bg-white p-6 text-gray-900 shadow">
          <h3 className="text-xl font-bold">Fun Fact</h3>
          <p className="mt-2 text-gray-600">I can recite the alphabet backwards.</p>
        </div>
      </div>
    </div>
  )
}

export default About
