'use client';

// Video dentro de un teléfono: se reproduce solo cuando está a la vista (y se pausa al salir), sin sonido y en bucle.
// Con «reducir movimiento» no arranca solo: se ve el póster y los controles.
import { useEffect, useRef, useState } from 'react';
import styles from './elplay.module.css';

interface PhoneVideoProps {
    name: string;
    label: string;
    /** El de arriba carga de una vez; los demás, al acercarse */
    eager?: boolean;
    size?: 'large' | 'small';
}

export default function PhoneVideo({ name, label, eager = false, size = 'large' }: PhoneVideoProps) {
    const video = useRef<HTMLVideoElement>(null);
    const [still, setStill] = useState(false);

    useEffect(() => {
        const element = video.current;
        if (!element) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (reduce.matches) {
            setStill(true);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.play().catch(() => setStill(true));
                } else {
                    element.pause();
                }
            },
            { threshold: 0.35 }
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <figure className={`${styles.phone} ${size === 'small' ? styles.phoneSmall : ''}`}>
            <div className={styles.phoneScreen}>
                <video
                    ref={video}
                    className={styles.phoneVideo}
                    src={`/elplay/${name}.mp4`}
                    poster={`/elplay/${name}.jpg`}
                    muted
                    loop
                    playsInline
                    controls={still}
                    preload={eager ? 'auto' : 'none'}
                    aria-label={label}
                />
            </div>
            <figcaption className={styles.srOnly}>{label}</figcaption>
        </figure>
    );
}
