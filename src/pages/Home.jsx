function Home() {
  return (
    <div className="mt-[12vh]">
      <img
        src={import.meta.env.BASE_URL + 'images/me.jpg'}
        alt="Van Gogh self-portrait"
        className="mx-auto size-40 rounded-full object-cover object-top sm:size-56"
      />
      <h1 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
        Samuel Meseret
      </h1>
      <p className="mt-3 text-xl">i am samuel</p>
    </div>
  )
}

export default Home
