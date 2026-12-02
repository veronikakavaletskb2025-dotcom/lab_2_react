function Footer() {
    return (
        <footer className="mt-12 flex flex-col items-center justify-center gap-4 bg-slate-900 px-6 py-8 text-slate-200 sm:flex-row sm:gap-8">
            <p className="tracking-wide">
                <b className="text-white">Phone:</b> +380 96 44 74 149
            </p>

            <a
                href="https://github.com/veronikakavaletskb2025-dotcom"
                className="rounded-lg border-2 border-white px-5 py-2 font-semibold text-white transition hover:scale-105 hover:bg-white hover:text-slate-900 focus:ring-4 focus:ring-violet-400 focus:outline-none"
            >
                GitHub
            </a>
        </footer>
    );
}

export default Footer;
