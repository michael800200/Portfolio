export default function Header() {
  return (
    <nav className="w-full flex h-16 justify-between items-center px-6 bg-emerald-700 text-emerald-50 shadow-md">
      <h1 className="text-2xl font-bold">Michael's Profile</h1>
      <ul className="flex gap-4 font-semibold">
        <li><a href="#projects" className="hover:text-amber-400">Projects</a></li>
        <li><a href="#resume" className="hover:text-amber-400">Resume</a></li>
        <li><a href="#connect" className="hover:text-amber-400">Connect</a></li>
      </ul>
    </nav>
  );
}
