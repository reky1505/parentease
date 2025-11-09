export default function LoginPage() {
  return (
    <main className="container-responsive py-10">
      <div className="max-w-md mx-auto card p-6">
        <h1 className="text-2xl font-bold">Log In</h1>
        <p className="text-sm text-slate-600 mt-1">E-mail / Username</p>
        <form className="mt-4 space-y-4">
          <div>
            <label className="label">E-mail / Username</label>
            <input className="input" placeholder="you@example.com" />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••" />
          </div>
          <div className="flex items-center justify-between">
            <button className="btn-primary">Enter</button>
            <button type="button" className="text-sm text-brand-700 hover:underline">Forgot a Password?</button>
          </div>
        </form>
      </div>
    </main>
  );
}
