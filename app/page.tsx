import { ContactForm } from "@/components/contact-form";
import { CourseTabs } from "@/components/course-tabs";
import { HeroSelector } from "@/components/hero-selector";
import { ArrowUpRight, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { ResponsiveImage } from "@/components/responsive-image";
import { SelectCourseButton } from "@/components/select-course-button";
import { SiteHeader } from "@/components/site-header";
import { articles, navigation, teachers, testimonials } from "@/lib/content";
import type { ImageKey } from "@/lib/images";

const values = [
  { title: "Authentic teachings", text: "Ancient yogic wisdom, shared with clarity and care." },
  { title: "Transformative experience", text: "Practice, philosophy, and teaching skills in one journey." },
  { title: "Inner growth", text: "Guidance for body, mind, and self-awareness." },
  { title: "Supportive community", text: "A welcoming space built on respect and connection." },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <section id="home" className="frame hero-section" aria-labelledby="hero-title">
          <HeroSelector />
        </section>

        <section id="about" className="frame about-section" aria-labelledby="about-title">
          <div className="about-layout page-shell">
            <div className="about-portrait">
              <ResponsiveImage name="about" alt="Anandam teacher sharing traditional yoga knowledge" sizes="(max-width: 800px) 100vw, 38vw" />
            </div>
            <div className="about-copy">
              <h2 id="about-title">Yoga, as a way of life.</h2>
              <p className="section-lead">Anandam is a family-owned international school rooted in traditional yoga and open to modern lives.</p>
              <div className="values-grid">
                {values.map((value) => (
                  <div key={value.title}>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </div>
                ))}
              </div>
              <a className="text-link" href="#certification">Why learn with Anandam <ArrowUpRight /></a>
            </div>
            <div className="about-detail">
              <ResponsiveImage name="shala" alt="The Anandam yoga shala and pool" sizes="(max-width: 800px) 100vw, 22vw" />
              <p>Traditional practice.<br />Personal attention.<br />Global perspective.</p>
            </div>
          </div>
        </section>

        <section id="courses" className="frame courses-section" aria-labelledby="courses-title">
          <div className="page-shell">
            <CourseTabs />
          </div>
        </section>

        <section id="retreats" className="frame retreats-section" aria-labelledby="retreats-title">
          <div className="retreats-heading page-shell">
            <h2 id="retreats-title">Pause. Recharge. Return to yourself.</h2>
            <p>Yoga and meditation retreats open to all levels, with space to rest and deepen your practice.</p>
          </div>
          <div className="retreat-grid">
            <article className="retreat-card">
              <ResponsiveImage name="retreat-india" alt="Yoga retreat in Rishikesh, India" sizes="(max-width: 700px) 100vw, 50vw" />
              <div className="retreat-content">
                <h3>Rishikesh, India</h3>
                <p>10 days, 1–10 March 2027</p>
                <div><strong>€1,300</strong><SelectCourseButton courseId="retreat-india" label="Explore retreat" /></div>
              </div>
            </article>
            <article className="retreat-card">
              <ResponsiveImage name="retreat-germany" alt="Yoga retreat in Germany" sizes="(max-width: 700px) 100vw, 50vw" />
              <div className="retreat-content">
                <h3>Heimbach, Germany</h3>
                <p>5 days, July, September & December</p>
                <div><strong>€1,200</strong><SelectCourseButton courseId="retreat-germany" label="Explore retreat" /></div>
              </div>
            </article>
          </div>
        </section>

        <section id="certification" className="frame certification-section" aria-labelledby="certification-title">
          <div className="certification-layout page-shell">
            <div className="certification-copy">
              <h2 id="certification-title">Learn with confidence.<br />Teach with recognition.</h2>
              <p>Anandam has been a Yoga Alliance registered school since 2017. Our certified trainings combine traditional philosophy, modern teaching methods, and supervised practice.</p>
              <a className="light-link" href="#contact">Ask about certification <ArrowUpRight /></a>
            </div>
            <div className="certification-marks">
              <ResponsiveImage name="yoga-alliance" alt="Yoga Alliance" sizes="180px" />
              <div>
                <ResponsiveImage name="rys-200" alt="Yoga Alliance RYS 200 registered school" sizes="140px" />
                <ResponsiveImage name="rys-300" alt="Yoga Alliance RYS 300 registered school" sizes="140px" />
              </div>
              <p>Internationally recognised education.<br />RYT 200 eligibility on successful completion.</p>
            </div>
            <blockquote className="certification-quote">
              <p>“We invite you to walk this path with us — towards balance, awareness, and a life lived fully.”</p>
              <span className="certification-attribution">Anandam Yoga School</span>
            </blockquote>
          </div>
        </section>

        <section id="teachers" className="frame teachers-section" aria-labelledby="teachers-title">
          <div className="teachers-heading page-shell">
            <h2 id="teachers-title">Guidance from teachers who live the practice.</h2>
            <p>Compassionate teaching, deep knowledge, and personal attention throughout your journey.</p>
          </div>
          <div className="teacher-grid page-shell">
            {teachers.map((teacher) => (
              <article className="teacher-card" key={teacher.name}>
                <div className="teacher-image">
                  <ResponsiveImage name={teacher.image as ImageKey} alt={`${teacher.name}, ${teacher.role} at Anandam Yoga School`} sizes="(max-width: 700px) 50vw, 20vw" />
                </div>
                <h3>{teacher.name}</h3>
                <p>{teacher.role}</p>
              </article>
            ))}
          </div>
          <div className="teacher-note page-shell">
            <p>Indian roots. International experience. One shared teaching family.</p>
            <a className="text-link" href="#contact">Meet your teachers <ArrowUpRight /></a>
          </div>
        </section>

        <section id="stories" className="frame stories-section" aria-labelledby="stories-title">
          <div className="stories-heading page-shell">
            <h2 id="stories-title">What students carry with them.</h2>
            <p>Reflections from graduates of Anandam’s international yoga teacher trainings.</p>
          </div>
          <div className="stories-grid page-shell">
            {testimonials.map((testimonial) => (
              <figure className="story-card" key={testimonial.name}>
                <blockquote>“{testimonial.quote}”</blockquote>
                <figcaption>
                  <ResponsiveImage name={testimonial.image as ImageKey} alt={testimonial.name} sizes="56px" />
                  <div><strong>{testimonial.name}</strong><span>{testimonial.country}</span></div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="journal" className="frame journal-section" aria-labelledby="journal-title">
          <div className="journal-heading page-shell">
            <h2 id="journal-title">Understand your training before you choose.</h2>
            <p>Clear answers about certification, class sizes, and safe teaching.</p>
          </div>
          <div className="journal-grid page-shell">
            {articles.map((article) => (
              <article className="journal-card" key={article.title}>
                <div className="journal-image">
                  <ResponsiveImage name={article.image as ImageKey} alt={article.alt} sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <div>
                  <h3>{article.title}</h3>
                  <p>{article.date}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="journal-note page-shell">
            <p>Need guidance for your own path?</p>
            <a className="text-link" href="#contact">Ask the school <ArrowUpRight /></a>
          </div>
        </section>

        <section id="contact" className="frame contact-section" aria-labelledby="contact-title">
          <div className="contact-layout page-shell">
            <div className="contact-copy">
              <h2 id="contact-title">Your next chapter starts with a conversation.</h2>
              <p>Tell us where you are in your practice. We’ll help you find the right training.</p>
              <address>
                <a href="tel:+491786115407"><PhoneIcon /><span>+49 178 6115407</span></a>
                <a href="mailto:info@anandamyogaschool.com"><MailIcon /><span>info@anandamyogaschool.com</span></a>
                <span><MapPinIcon /><span>Hausener Str. 300, 52396 Heimbach, Germany</span></span>
              </address>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main page-shell">
          <div className="footer-brand">
            <img src="/images/logo.png" width="512" height="430" alt="Anandam Yoga School" />
            <p>Traditional yoga education.<br />An international teaching family.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.slice(1, 5).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <div className="footer-contact">
            <a href="mailto:anandamyogaschool@gmail.com">anandamyogaschool@gmail.com</a>
            <a href="tel:+491786115407">+49 178 6115407</a>
            <div className="social-links">
              <a href="https://www.instagram.com/anandamyogaschool/" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://www.facebook.com/anandamyogaschool/" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://www.youtube.com/channel/UClWheQd02lVVg-sJC8OMhjg" target="_blank" rel="noreferrer">YouTube</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom page-shell">
          <p>© 2026 Anandam Yoga School. All rights reserved.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
