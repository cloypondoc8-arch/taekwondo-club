export default function Contact() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Contact</h1>

      <div className="rounded-xl border border-white/10 p-4 space-y-2">
        <p className="text-white/80">Phone: +63 ___ ___ ____</p>
        <p className="text-white/80">Email: yourclub@email.com</p>
        <p className="text-white/80">Address: Your gym address</p>

        <p className="text-white/60 text-sm">
          Next, we’ll upgrade this into a real contact form that saves to Supabase.
        </p>
      </div>
    </div>
  );
}
