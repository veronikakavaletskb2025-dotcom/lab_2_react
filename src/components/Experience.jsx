function Experience() {
    return (
        <section className="rounded-2xl border-l-4 border-indigo-500 bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl dark:bg-slate-900">
            <h3 className="mb-4 border-b-2 border-indigo-100 pb-2 text-xl font-bold text-slate-800 dark:border-slate-700 dark:text-slate-100">
                Experience:
            </h3>

            <div className="space-y-4">
                <p className="text-slate-700 dark:text-slate-300">
                    <b className="text-indigo-700 dark:text-indigo-300">Student Projects</b> — Developing
                    Python projects and completing cybersecurity laboratory
                    assignments.
                </p>

                <p className="text-slate-700 dark:text-slate-300">
                    <b className="text-indigo-700 dark:text-indigo-300">Academic Experience</b> — Working
                    with Python, Git, GitHub, HTML, and basic cybersecurity tools.
                </p>
            </div>
        </section>
    );
}

export default Experience;
