function Header({ theme, onToggleTheme }) {
    return (
        // градієнтна шапка: flex-колонка по центру, великі відступи, тінь
        <header className="relative flex flex-col items-center bg-gradient-to-br from-slate-900 via-indigo-800 to-violet-600 px-6 py-14 text-white shadow-xl dark:from-black dark:via-slate-900 dark:to-indigo-950">
            {/* кнопка ручного перемикання теми */}
            <button
                type="button"
                onClick={onToggleTheme}
                className="absolute top-4 right-4 rounded-full border-2 border-white/60 bg-white/10 px-4 py-1 text-sm font-medium transition hover:bg-white/25"
            >
                {theme === "dark" ? "☀️ Денна тема" : "🌙 Нічна тема"}
            </button>

            <h1 className="font-serif text-4xl font-bold tracking-wide md:text-5xl">
                Veronika Kavalets CV
            </h1>
            <h2 className="mt-3 text-lg font-light tracking-widest text-indigo-100 uppercase">
                Cybersecurity Student
            </h2>
            <span className="mt-5 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm">
                Lviv Polytechnic · KB-205
            </span>
        </header>
    );
}

export default Header;
