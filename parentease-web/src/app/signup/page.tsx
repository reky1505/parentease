export default function SignupPage() {
  return (
    <main className="container-responsive py-10">
      <div className="max-w-md mx-auto card p-6">
        <h1 className="text-2xl font-bold">Sign Up</h1>
        <form className="mt-4 space-y-4">
          <div>
            <label className="label">E-mail</label>
            <input className="input" placeholder="you@example.com" />
          </div>
          <div>
            <label className="label">Child Name</label>
            <input className="input" placeholder="Nama Anak" />
          </div>
          <div>
            <label className="label">Username (Parent Name)</label>
            <input className="input" placeholder="Nama Orang Tua" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Child Age</label>
              <input className="input" placeholder="Usia" />
            </div>
            <div>
              <label className="label">Country</label>
              <input className="input" placeholder="Indonesia" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Create a Password</label>
              <input className="input" type="password" placeholder="••••••••" />
            </div>
            <div>
              <label className="label">Confirm Password</label>
              <input className="input" type="password" placeholder="••••••••" />
            </div>
          </div>
          <button className="btn-primary w-full">Enter</button>
          <p className="text-sm text-center mt-2">Already have an account? <a className="text-brand-700 hover:underline" href="/login">Log In</a></p>
        </form>
      </div>
    </main>
  );
}
