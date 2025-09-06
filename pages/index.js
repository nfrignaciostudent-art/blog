import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello! My name is Nhico Francis Ignacio. I enjoy sports, especially car racing, because it gives me excitement and keeps me engaged. My favorite song is "Never Gonna Give You Up," which always lifts my mood and motivates me. When it comes to food, I really love adobo because of its savory and comforting taste. In the future, I see myself as a successful yet simple man with a fulfilling career as a software developer, continuing to grow both personally and professionally while living a meaningful life.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}