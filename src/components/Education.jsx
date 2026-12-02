function Education() {
    return (
        <section className="rounded-2xl border-l-4 border-violet-500 bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl dark:bg-slate-900">
            <h3 className="mb-4 border-b-2 border-violet-100 pb-2 text-xl font-bold text-slate-800 dark:border-slate-700 dark:text-slate-100">
                Education:
            </h3>
            <p className="text-slate-700 dark:text-slate-300">
                Cybersecurity, Lviv Polytechnic National University
            </p>
            <p className="mt-2 inline-block rounded-md bg-violet-100 px-3 py-1 text-sm font-medium text-violet-700 italic dark:bg-violet-950 dark:text-violet-300">
                09/2025 - now
            </p>
        </section>
    );
}

export default Education;
