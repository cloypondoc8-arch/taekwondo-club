export default function Home() {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border p-6">
        <h1 className="text-3xl font-bold">Your Taekwondo Club</h1>
        <p className="mt-2 text-gray-700">
          Welcome! We train discipline, confidence, and fitness — beginners welcome.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border p-4">
          <h2 className="font-semibold">Classes</h2>
          <p className="text-sm text-gray-700">Kids • Teens • Adults</p>
        </div>
        <div className="rounded-xl border p-4">
          <h2 className="font-semibold">Location</h2>
          <p className="text-sm text-gray-700">Add your gym address</p>
        </div>
        <div className="rounded-xl border p-4">
          <h2 className="font-semibold">Join us</h2>
          <p className="text-sm text-gray-700">Message us to start training</p>
        </div>
      </section>
    </div>
  );
}
