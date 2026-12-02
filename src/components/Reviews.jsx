import { useEffect, useState } from "react";

// Номер варіанта = порядковий номер у журналі групи
const VARIANT = 12;

function Reviews() {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // порожній масив залежностей — запит виконується один раз при монтуванні
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
            .then((response) => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then((data) => setComments(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <section className="rounded-2xl border-l-4 border-emerald-500 bg-white p-6 shadow-lg dark:bg-slate-900">
            <h3 className="mb-4 border-b-2 border-emerald-100 pb-2 text-xl font-bold text-slate-800 dark:border-slate-700 dark:text-slate-100">
                Reviews from employers:
            </h3>

            {loading && <p className="text-slate-500">Завантаження відгуків...</p>}
            {error && (
                <p className="text-red-600">Не вдалося завантажити відгуки ({error}).</p>
            )}

            <div className="grid gap-4">
                {comments.map((comment) => (
                    <article
                        key={comment.id}
                        className="rounded-xl bg-emerald-50 p-4 transition hover:shadow-md dark:bg-emerald-950/40"
                    >
                        <h4 className="font-semibold text-emerald-800 capitalize dark:text-emerald-300">
                            {comment.name}
                        </h4>
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                            {comment.email}
                        </span>
                        <p className="mt-2 text-slate-700 dark:text-slate-300">{comment.body}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Reviews;
