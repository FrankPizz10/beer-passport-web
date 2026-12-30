import '../App.css';
import { DiAndroid, DiApple } from "react-icons/di";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import qrCode from '../assets/BeerPassportQR.png'
import beerLogo from '../assets/BeerIcon.png'
import { motion } from "framer-motion"

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 } }

const Home = () => {
    return (
        <main className='page'>
            <header className='nav'>
                <div className='brand'>
                    <img src={beerLogo} alt="" />
                    <span>BeerPassport</span>
                </div>
                <a className='navCta' href="https://apps.apple.com/us/app/beerpassport/id6476255138" target="_blank" rel="noopener noreferrer">Get the app</a>
            </header>

            <section className='hero'>
                <motion.div {...fade} transition={{ duration: 0.7 }} className='heroCopy'>
                    <p className='eyebrow'>Your personal beer passport</p>
                    <h1>Explore new beers.<br />Build your passport.</h1>
                    <p className='lede'>Track every beer you try, complete collections, and earn visa stamps as you go. Pour your path, one pour at a time.</p>
                    <div className='buttonContainer'>
                        <a href="https://apps.apple.com/us/app/beerpassport/id6476255138" target="_blank" rel="noopener noreferrer">
                            <button>Download Apple <DiApple /></button>
                        </a>
                        <a href={import.meta.env.VITE_ANDROID_APK} download target="_blank" rel="noopener noreferrer">
                            <button className='secondary'>Download Android <DiAndroid /></button>
                        </a>
                    </div>
                </motion.div>

                <motion.div {...fade} transition={{ duration: 0.7, delay: 0.15 }} className='passportCard'>
                    <div className='stampFrame'>
                        <img className='cardLogo' src={beerLogo} alt="BeerPassport mug logo" />
                        <p className='cardTitle'>BeerPassport</p>
                        <p className='cardSub'>Pour Your Path.</p>
                        <div className='qrContainer hide-on-mobile'>
                            <img src={qrCode} alt="QR code to download BeerPassport" />
                            <span>Scan to download</span>
                        </div>
                    </div>
                </motion.div>
            </section>

            <section className='features'>
                <motion.article {...fade} transition={{ duration: 0.6 }}>
                    <h3>Track your tastings</h3>
                    <p>Log the beers you try and build a passport that grows with every pour.</p>
                </motion.article>
                <motion.article {...fade} transition={{ duration: 0.6, delay: 0.1 }}>
                    <h3>Complete collections</h3>
                    <p>Work through curated collections and watch your progress fill in.</p>
                </motion.article>
                <motion.article {...fade} transition={{ duration: 0.6, delay: 0.2 }}>
                    <h3>Earn visa stamps</h3>
                    <p>Finish a collection and collect its stamp in your passport.</p>
                </motion.article>
            </section>

            <footer className='footer'>
                <span>BeerPassport · Pour Your Path. · 21+ only. Please drink responsibly.</span>
                <span className='socialLinks'>
                    <a href='https://www.instagram.com/beerpassportofficial' target='_blank' rel='noopener noreferrer' aria-label='BeerPassport on Instagram'><FaInstagram /> Instagram</a>
                    <a href='https://www.tiktok.com/@beerpassportofficial' target='_blank' rel='noopener noreferrer' aria-label='BeerPassport on TikTok'><FaTiktok /> TikTok</a>
                </span>
                <span className='footerLinks'>
                    <a href='/privacy'>Privacy Policy</a>
                    <a href='/terms'>Terms of Use</a>
                    <a href='/delete-account'>Delete Account</a>
                </span>
            </footer>
        </main>
    )
}

export default Home;
