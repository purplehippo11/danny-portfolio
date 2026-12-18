function Resume() {
  const resume = `${import.meta.env.BASE_URL}danny-ma-resume.pdf`

  return (
    <div className="p-8">
      <h2 className="mb-6 text-3xl font-bold">Resume</h2>
      <a href={resume} className="font-semibold underline">Open resume PDF</a>
      <iframe
        src={resume}
        title="Danny Ma Resume"
        className="mx-auto mt-4 h-[75vh] w-full max-w-4xl rounded border border-gray-300"
      />
    </div>
  )
}

export default Resume
