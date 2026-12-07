// Página de presentación de El Play (grullonb.com/elplay): qué es, videos reales de la app (juego simulado con
// jugadores ficticios) y los enlaces para abrirla o instalarla. Estilo propio de El Play, aparte del portafolio.
import type { Metadata } from 'next';
import { Barlow_Condensed, Outfit } from 'next/font/google';
import PhoneVideo from './PhoneVideo';
import styles from './elplay.module.css';

const outfit = Outfit({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--ep-sans' });
const barlow = Barlow_Condensed({ subsets: ['latin'], weight: ['700', '800'], variable: '--ep-display' });

const APP = 'https://elplay.grullonb.com';

export const metadata: Metadata = {
    metadataBase: new URL('https://grullonb.com'),
    title: 'El Play · Béisbol dominicano en vivo',
    description: 'Marcador en vivo pitcheo a pitcheo, una animación para cada jugada, el terreno con los peloteros, estadísticas, posiciones y Fantasy. Gratis, en tu teléfono.',
    icons: { icon: '/elplay/logo.svg' },
    openGraph: {
        title: 'El Play · Béisbol dominicano en vivo',
        description: 'Pitcheo a pitcheo, con una animación para cada jugada. Gratis, en tu teléfono.',
        url: 'https://grullonb.com/elplay',
        siteName: 'El Play',
        locale: 'es_DO',
        type: 'website',
        images: [{ url: '/elplay/og.jpg', width: 1200, height: 630, alt: 'El Play en el teléfono: un jonrón animado, el terreno y la tormenta eléctrica' }]
    },
    twitter: { card: 'summary_large_image', title: 'El Play · Béisbol dominicano en vivo', images: ['/elplay/og.jpg'] }
};

const Logo = ({ size = 36 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <defs>
            <linearGradient id="ep-plate" x1="8" y1="5" x2="56" y2="57" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#1e4fd8" />
                <stop offset="0.55" stopColor="#1e3a8a" />
                <stop offset="1" stopColor="#d61f3a" />
            </linearGradient>
        </defs>
        <path d="M14 5h36a6 6 0 0 1 6 6v21.6a6 6 0 0 1-1.76 4.24L36.24 54.84a6 6 0 0 1-8.48 0L9.76 36.84A6 6 0 0 1 8 32.6V11a6 6 0 0 1 6-6z" fill="url(#ep-plate)" />
        <circle cx="32" cy="26.7" r="13" fill="#fff" />
        <g fill="none" stroke="#e11d2e" strokeLinecap="round">
            <path d="M23.4 17.4c3.1 2.6 4.8 5.8 4.8 9.3s-1.7 6.7-4.8 9.3" strokeWidth="1.3" />
            <path d="M40.6 17.4c-3.1 2.6-4.8 5.8-4.8 9.3s1.7 6.7 4.8 9.3" strokeWidth="1.3" />
            <path d="M22.3 17.4c3.1 2.6 4.8 5.8 4.8 9.3s-1.7 6.7-4.8 9.3" strokeWidth="1.7" strokeDasharray="0.01 2.3" />
            <path d="M41.7 17.4c-3.1 2.6-4.8 5.8-4.8 9.3s1.7 6.7 4.8 9.3" strokeWidth="1.7" strokeDasharray="0.01 2.3" />
        </g>
    </svg>
);

interface Showcase {
    id: string;
    video: string;
    kicker: string;
    title: string;
    text: string;
    points: string[];
    tone: 'blue' | 'green' | 'red' | 'gold';
}

const SHOWCASES: Showcase[] = [
    {
        id: 'jugadas',
        video: 'jugadas',
        kicker: 'Animaciones',
        title: 'Cada jugada, con su animación',
        text: 'El jonrón sale volando con su distancia y su velocidad, el ponche llega con su K y el hit con el color del equipo. ¿Te lo perdiste? Toca la jugada y la ves otra vez.',
        points: ['Jonrón con el vuelo de la bola', 'Ponche, hit, base por bolas y más', 'Repite cualquier jugada del juego'],
        tone: 'green'
    },
    {
        id: 'terreno',
        video: 'terreno',
        kicker: 'El terreno',
        title: 'Quién está en cada posición',
        text: 'Toca las bases y aparece el terreno con la defensa, el bateador y el que está en espera. Entra a la ficha de un pelotero y, al volver, sigues en el terreno.',
        points: ['La defensa completa, posición por posición', 'Al bate y en espera', 'Ficha del pelotero con su temporada'],
        tone: 'blue'
    },
    {
        id: 'efectos',
        video: 'efectos',
        kicker: 'Juego detenido',
        title: 'Cuando para el juego, la app lo siente',
        text: 'Si se va la luz, bajan las lámparas del estadio y parpadean. Con tormenta eléctrica llueve y relampaguea, y con niebla todo se nubla. Se quitan con un toque.',
        points: ['Apagón con las luces del play', 'Tormenta eléctrica y lluvia', 'Niebla sobre el terreno'],
        tone: 'gold'
    },
    {
        id: 'estadisticas',
        video: 'estadisticas',
        kicker: 'Estadísticas',
        title: 'Líderes y números de la temporada',
        text: 'Jonrones, promedio, carreras impulsadas, efectividad y ponches: los líderes de cada categoría y la tabla completa para comparar.',
        points: ['Líderes de bateo y pitcheo', 'Estadísticas de toda la liga', 'Compártelos como imagen'],
        tone: 'blue'
    },
    {
        id: 'posiciones',
        video: 'posiciones',
        kicker: 'Posiciones',
        title: 'La tabla y la carrera por el Round Robin',
        text: 'Quién va arriba, a cuántos juegos está cada equipo y cómo se movió la carrera día a día.',
        points: ['Serie regular, Round Robin y Serie final', 'Racha y últimos 10', 'La carrera de cada equipo en una gráfica'],
        tone: 'red'
    }
];

const MORE = [
    { title: 'Fantasy', text: 'Arma tu equipo cada día, suma puntos con lo que hacen tus peloteros y compite en ligas con tus panas.' },
    { title: 'Avisos', text: 'Te avisa 10 minutos antes, al empezar, con cada carrera, jonrón o cambio de ventaja y al final, aunque no tengas la app abierta.' },
    { title: 'Para Instagram', text: 'El marcador o tu equipo de Fantasy como historia o post, con tu foto de fondo si quieres.' },
    { title: 'Retos ABS', text: 'Cuántos retos le quedan a cada equipo y cuáles ganaron, en la misma barra del marcador.' },
    { title: 'Claro u oscuro', text: 'Se adapta a tu teléfono, en español o en inglés, y con texto grande si lo prefieres.' },
    { title: 'Sin tienda', text: 'Se instala desde el navegador en segundos, en iPhone o Android, y se actualiza sola.' }
];

export default function ElPlayPage() {
    return (
        <div className={`${outfit.variable} ${barlow.variable} ${styles.page}`}>
            <header className={styles.top}>
                <a className={styles.brand} href={APP} aria-label="Abrir El Play">
                    <Logo size={34} />
                    <span>El Play</span>
                </a>
                <a className={styles.topCta} href={APP}>
                    Abrir la app
                </a>
            </header>

            <main>
                <section className={styles.hero} aria-labelledby="ep-hero-title">
                    <div className={styles.heroText}>
                        <p className={styles.eyebrow}>
                            <span className={styles.liveDot} aria-hidden="true" />
                            LIDOM · Clásico Mundial · Serie del Caribe
                        </p>
                        <h1 id="ep-hero-title" className={styles.heroTitle}>
                            El béisbol dominicano, <span className={styles.gradientText}>pitcheo a pitcheo</span>
                        </h1>
                        <p className={styles.lead}>
                            Del calendario al juego en un toque: la zona de strike se llena con cada lanzamiento, y el conteo, los outs y los
                            corredores cambian solos. Con una animación para cada jugada. Gratis y en tu teléfono.
                        </p>
                        <div className={styles.ctas}>
                            <a className={styles.primary} href={APP}>
                                Abrir El Play
                            </a>
                            <a className={styles.secondary} href={`${APP}/instalar`}>
                                Instalar en el teléfono
                            </a>
                        </div>
                        <ul className={styles.chips} aria-label="Lo que trae">
                            <li>Animaciones</li>
                            <li>Estadísticas</li>
                            <li>Fantasy</li>
                            <li>Avisos</li>
                        </ul>
                    </div>
                    <div className={styles.heroPhone}>
                        <div className={styles.glow} aria-hidden="true" />
                        <PhoneVideo name="en-vivo" label="De la portada a un juego en vivo en El Play, pitcheo a pitcheo" eager />
                    </div>
                </section>

                <nav className={styles.jump} aria-label="Lo que vas a ver">
                    {SHOWCASES.map((item) => (
                        <a key={item.id} href={`#${item.id}`}>
                            {item.kicker}
                        </a>
                    ))}
                </nav>

                {SHOWCASES.map((item, index) => (
                    <section key={item.id} id={item.id} className={`${styles.showcase} ${index % 2 ? styles.flip : ''}`} aria-labelledby={`ep-${item.id}`}>
                        <div className={styles.showcaseText}>
                            <p className={`${styles.kicker} ${styles[item.tone]}`}>{item.kicker}</p>
                            <h2 id={`ep-${item.id}`} className={styles.title}>
                                {item.title}
                            </h2>
                            <p className={styles.body}>{item.text}</p>
                            <ul className={styles.points}>
                                {item.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.showcasePhone}>
                            <PhoneVideo name={item.video} label={`${item.title} en El Play`} />
                        </div>
                    </section>
                ))}

                <section className={styles.playball} aria-labelledby="ep-playball">
                    <div className={styles.playballText}>
                        <p className={`${styles.kicker} ${styles.gold}`}>El primer pitcheo</p>
                        <h2 id="ep-playball" className={styles.title}>
                            ¡Playball!
                        </h2>
                        <p className={styles.body}>Cuando empieza el juego se prenden las luces del play y arranca el marcador. Si estás mirando, lo ves en el momento.</p>
                    </div>
                    <PhoneVideo name="playball" label="Las luces del play al empezar el juego en El Play" size="small" />
                </section>

                <section className={styles.more} aria-labelledby="ep-more">
                    <h2 id="ep-more" className={styles.title}>
                        Y además
                    </h2>
                    <ul className={styles.moreGrid}>
                        {MORE.map((item) => (
                            <li key={item.title} className={styles.moreCard}>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className={styles.final} aria-labelledby="ep-final">
                    <Logo size={64} />
                    <h2 id="ep-final" className={styles.finalTitle}>
                        ¿Listo para el próximo juego?
                    </h2>
                    <p className={styles.body}>Ábrelo en el navegador o instálalo en tu pantalla de inicio. No hace falta cuenta para ver los juegos.</p>
                    <div className={styles.ctas}>
                        <a className={styles.primary} href={APP}>
                            Abrir El Play
                        </a>
                        <a className={styles.secondary} href={`${APP}/instalar`}>
                            Instalar en el teléfono
                        </a>
                    </div>
                </section>
            </main>

            <footer className={styles.footer}>
                <p>
                    Hecho en República Dominicana por{' '}
                    <a href="https://grullonb.com">Randy Grullón</a>.
                </p>
                <p className={styles.note}>Los videos son de la app real con un juego simulado: los nombres de los peloteros son inventados.</p>
            </footer>
        </div>
    );
}
