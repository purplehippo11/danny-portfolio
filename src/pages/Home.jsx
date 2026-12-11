function Home() {
  return (
    <div className="p-8">
      <img
        src={`${import.meta.env.BASE_URL}images/me.jpg`}
        alt="Danny Ma"
        className="w-40 rounded-full"
      />
      <h1 className="text-5xl font-bold">Danny Ma</h1>
      <p className="text-xl">i love cooking</p>
    </div>
  )
}

export default Home
