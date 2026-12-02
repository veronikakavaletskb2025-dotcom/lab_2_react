import { useEffect, useState } from "react";

function Footer() {
    const [systemInfo, setSystemInfo] = useState({});

    // при монтуванні компонента: зчитати дані браузера,
    // зберегти їх у localStorage, а потім прочитати звідти
    useEffect(() => {
        const info = {
            "Браузер (userAgent)": navigator.userAgent,
            "Платформа (ОС)": navigator.platform,
            "Мова": navigator.language,
            "Роздільна здатність екрана": `${window.screen.width}×${window.screen.height}`,
        };
        localStorage.setItem("systemInfo", JSON.stringify(info));

        const saved = JSON.parse(localStorage.getItem("systemInfo") || "{}");
        setSystemInfo(saved);
    }, []);

    return (
        <footer className="mt-12 bg-slate-900 px-6 py-8 text-slate-200 dark:bg-black">
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
                <p className="tracking-wide">
                    <b className="text-white">Phone:</b> +380 96 44 74 149
                </p>

                <a
                    href="https://github.com/veronikakavaletskb2025-dotcom"
                    className="rounded-lg border-2 border-white px-5 py-2 font-semibold text-white transition hover:scale-105 hover:bg-white hover:text-slate-900 focus:ring-4 focus:ring-violet-400 focus:outline-none"
                >
                    GitHub
                </a>
            </div>

            <div className="mx-auto mt-6 max-w-4xl text-sm text-slate-400">
                <h4 className="mb-2 font-semibold text-slate-200">
                    Інформація про систему (з localStorage):
                </h4>
                <ul className="list-inside list-disc space-y-1 break-words">
                    {Object.entries(systemInfo).map(([key, value]) => (
                        <li key={key}>
                            <b className="text-slate-300">{key}:</b> {value}
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}

export default Footer;
