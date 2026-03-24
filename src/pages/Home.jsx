import { useNavigate } from 'react-router-dom'
import heroImg from '../assets/hero.jpg'
import styles from './Home.module.css'

import photo1 from '../assets/photo1.png'
import photo2 from '../assets/photo2.png'
import photo3 from '../assets/photo3.png'
import photo4 from '../assets/photo4.png'
import photo5 from '../assets/photo5.png'
import photo6 from '../assets/photo6.png'
import photo7 from '../assets/photo7.png'
import photo8 from '../assets/photo8.png'
import photo9 from '../assets/photo9.png'
import photo10 from '../assets/photo10.png'
import photo11 from '../assets/photo11.png'
import photo12 from '../assets/photo12.png'
import photo13 from '../assets/photo13.png'
import photo14 from '../assets/photo14.png'
import photo15 from '../assets/photo15.png'
import photo16 from '../assets/photo16.png'
import photo17 from '../assets/photo17.png'
import photo18 from '../assets/photo18.png'
import photo19 from '../assets/photo19.png'
import photo20 from '../assets/photo20.png'
import photo21 from '../assets/photo21.png'
import photo22 from '../assets/photo22.png'
import photo23 from '../assets/photo23.png'
import photo24 from '../assets/photo24.png'
import photo25 from '../assets/photo25.png'
import photo26 from '../assets/photo26.png'
import photo27 from '../assets/photo27.png'
import photo28 from '../assets/photo28.png'
import photo29 from '../assets/photo29.png'
import photo30 from '../assets/photo30.png'
import photo31 from '../assets/photo31.png'
import photo32 from '../assets/photo32.png'
import photo33 from '../assets/photo33.png'
import photo34 from '../assets/photo34.png'
import photo35 from '../assets/photo35.png'
import photo36 from '../assets/photo36.png'

const all = [
  photo1, photo2, photo3, photo4, photo5, photo6, photo7, photo8, photo9,
  photo10, photo11, photo12, photo13, photo14, photo15, photo16, photo17,
  photo18, photo19, photo20, photo21, photo22, photo23, photo24, photo25,
  photo26, photo27, photo28, photo29, photo30, photo31, photo32, photo33,
  photo34, photo35, photo36,
]

// Spread evenly across 3 rows
const row1 = all.filter((_, i) => i % 3 === 0)
const row2 = all.filter((_, i) => i % 3 === 1)
const row3 = all.filter((_, i) => i % 3 === 2)

function Strip({ photos, direction, duration }) {
  const doubled = [...photos, ...photos]
  return (
    <div className={styles.strip}>
      <div
        className={direction === 'left' ? styles.trackLeft : styles.trackRight}
        style={{ animationDuration: duration }}
      >
        {doubled.map((src, i) => (
          <div key={i} className={styles.photoWrap}>
            <img src={src} alt="" className={styles.photo} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()

  return (
    <main>
      <section className={styles.hero}>
        <img src={heroImg} alt="CSA group photo" className={styles.heroImg} />
        <div className={styles.overlay} />
        <div className={styles.content}>
          <h1 className={styles.heading}>Kevin for VP Prod</h1>
          <button className={styles.cta} onClick={() => navigate('/experience')}>
            Experiences &nbsp;→
          </button>
        </div>
      </section>

      <section className={styles.gallery}>
        <Strip photos={row1} direction="left"  duration="35s" />
        <Strip photos={row2} direction="right" duration="28s" />
        <Strip photos={row3} direction="left"  duration="40s" />
      </section>
    </main>
  )
}
