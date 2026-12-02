import { useEffect, useState } from "react";

// ендпойнт Formspree (той самий, що в частині 1)
const FORMSPREE_URL = "https://formspree.io/f/moedgpwz";

function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);

    // відкрити модальне вікно через 1 хвилину (60 000 мс) після монтування
    useEffect(() => {
        const timer = setTimeout(() => setIsOpen(true), 60000);
        // прибираємо таймер, якщо компонент зникне раніше
        return () => clearTimeout(timer);
    }, []);

    const inputClass =
        "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100";

    return (
        // умовний рендеринг: вікно показується, лише коли isOpen === true
        isOpen && (
            <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
                onClick={(event) => event.target === event.currentTarget && setIsOpen(false)}
            >
                <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="absolute top-3 right-4 text-2xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                        aria-label="Закрити"
                    >
                        ×
                    </button>

                    <h3 className="mb-4 text-xl font-bold text-indigo-700 dark:text-indigo-300">
                        Зв'яжіться зі мною
                    </h3>

                    <form action={FORMSPREE_URL} method="POST" className="flex flex-col gap-3">
                        <label className="text-sm">
                            Ім'я
                            <input type="text" name="name" required className={inputClass} />
                        </label>
                        <label className="text-sm">
                            Email
                            <input type="email" name="email" required className={inputClass} />
                        </label>
                        <label className="text-sm">
                            Номер телефону
                            <input type="tel" name="phone" required className={inputClass} />
                        </label>
                        <label className="text-sm">
                            Повідомлення
                            <textarea name="message" rows="4" required className={inputClass} />
                        </label>

                        <div className="mt-2 flex gap-3">
                            <button
                                type="submit"
                                className="flex-1 rounded-lg bg-indigo-600 py-2 font-semibold text-white transition hover:bg-indigo-700"
                            >
                                Надіслати
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg border border-slate-300 px-4 py-2 transition hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
                            >
                                Закрити
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )
    );
}

export default ContactForm;
