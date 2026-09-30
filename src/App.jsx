import Header from "./components/Header";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Footer from "./components/Footer";

function App() {
    return (
        <>
            <Header />

            <main>
                <section>
                    <h3>Skills:</h3>
                    <ul>
                        <li>Python</li>
                        <li>HTML</li>
                        <li>Git</li>
                        <li>GitHub</li>
                        <li>Cybersecurity</li>
                        <li>Linux Basics</li>
                        <li>SQL Basics</li>
                        <li>Object-Oriented Programming</li>
                        <li>Problem Solving</li>
                        <li>Teamwork</li>
                    </ul>
                </section>

                <Education />
                <Experience />

                <section>
                    <h3>Projects:</h3>

                    <p>
                        <b>Cybersecurity Python Labs</b> — Python projects
                        focused on cybersecurity, password security, hashing,
                        and data analysis.
                    </p>

                    <p>
                        <b>Web Development</b> — Creating web pages using
                        HTML and learning modern web development technologies.
                    </p>

                    <p>
                        <b>GitHub Projects</b> — Working with Git and GitHub
                        to manage and publish programming projects.
                    </p>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default App;