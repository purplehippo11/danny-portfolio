function Home() {
  return (
    <div className="flex flex-col items-center gap-8 p-8 sm:flex-row sm:text-left">
      <img
        src={`${import.meta.env.BASE_URL}images/me.jpg`}
        alt="Danny Ma"
        className="h-40 w-40 shrink-0 rounded-full object-cover"
      />
      <div>
        <h1 className="text-5xl font-bold">Danny Ma</h1>
        <p className="mt-2 text-xl">Welcome to my awesome frickin’ portfolio. Check out some of my weird projects on the Work page.</p>
      </div>
    </div>
  )
}

export default Home
