import './Footer.css'

export default function Footer() {
    return (
        <footer className="footer">
            <p>Filmklubben Rulletekst</p>
            <p>Discover. Watch. Discuss.</p>
            <p>© {new Date().getFullYear()} Filmklubben Rulletekst</p>
        </footer>
    )
}