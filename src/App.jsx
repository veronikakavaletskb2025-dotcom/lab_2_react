import Header from "./components/Header";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Footer from "./components/Footer";

const skills = [
    "Python",
    "HTML",
    "Git",
    "GitHub",
    "Cybersecurity",
    "Linux Basics",
    "SQL Basics",
    "Object-Oriented Programming",
    "Problem Solving",
    "Teamwork",
];

function App() {
    return (
        <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
            <Header />

            {/* сітка: одна колонка на телефоні, дві — від md */}
            <main className="mx-auto mt-10 grid max-w-6xl gap-8 px-6 md:grid-cols-[300px_1fr]">
                <section className="h-fit rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
                    <h3 className="mb-4 border-b-2 border-slate-100 pb-2 text-xl font-bold text-slate-800">
                        Skills:
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                            <li
                                key={skill}
                                className="cursor-default rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 ring-1 ring-indigo-200 transition hover:bg-indigo-600 hover:text-white"
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </section>

                <div className="flex flex-col gap-8">
                    <Education />
                    <Experience />

                    <section className="rounded-2xl border-l-4 border-amber-400 bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                        <h3 className="mb-4 border-b-2 border-amber-100 pb-2 text-xl font-bold text-slate-800">
                            Projects:
                        </h3>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-xl bg-amber-50 p-4 transition hover:scale-105">
                                <b className="block text-amber-700">Cybersecurity Python Labs</b>
                                <p className="mt-1 text-sm text-slate-600">
                                    Python projects focused on cybersecurity, password
                                    security, hashing, and data analysis.
                                </p>
                            </div>

                            <div className="rounded-xl bg-amber-50 p-4 transition hover:scale-105">
                                <b className="block text-amber-700">Web Development</b>
                                <p className="mt-1 text-sm text-slate-600">
                                    Creating web pages using HTML and learning modern web
                                    development technologies.
                                </p>
                            </div>

                            <div className="rounded-xl bg-amber-50 p-4 transition hover:scale-105">
                                <b className="block text-amber-700">GitHub Projects</b>
                                <p className="mt-1 text-sm text-slate-600">
                                    Working with Git and GitHub to manage and publish
                                    programming projects.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default App;
