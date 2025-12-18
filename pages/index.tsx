import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Avinash Sewpersadh</title>
        <meta name="description" content="Avinash Sewpersadh - Engineer & Creator" />
        <link rel="icon" href="/favicon.ico" />
        {/* Graffiti-style fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Permanent+Marker&family=Rubik+Mono+One&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Avinash Sewpersadh
        </h1>
        <p className={styles.description}>
          engineer // creator // innovator
        </p>

        <div className={styles.links}>
          <a href="https://github.com/dotavi" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/asewpersadh" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:avi.ukzn@gmail.com">Email</a>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>
          &copy; {new Date().getFullYear()} dotavi
        </p>
      </footer>
    </div>
  );
}
