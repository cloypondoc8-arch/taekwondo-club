export default function Membership() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Membership</h1>

      <div className="rounded-xl border border-white/10 p-4 space-y-3">
        <div className="rounded-lg border border-white/10 p-3">
          <p className="font-semibold">Trial Class</p>
          <p className="text-white/80">Free / ₱___ / $___ (choose one)</p>
        </div>

        <div className="rounded-lg border border-white/10 p-3">
          <p className="font-semibold">Monthly</p>
          <p className="text-white/80">₱___ / $___</p>
        </div>

        <div className="rounded-lg border border-white/10 p-3">
          <p className="font-semibold">Uniform</p>
          <p className="text-white/80">Dobok price info</p>
        </div>

        <p className="text-white/60 text-sm">
          We can improve this page later with real pricing and FAQs.
        </p>
      </div>
    </div>
  );
}
