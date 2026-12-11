import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import SmoothScroll from './components/layout/SmoothScroll.jsx';
import Hero from './components/sections/Hero.jsx';
import Marquee from './components/sections/Marquee.jsx';
import StatsBar from './components/sections/StatsBar.jsx';
import ComingSoon from './components/sections/ComingSoon.jsx';
import NotifyForm from './components/sections/NotifyForm.jsx';
import HowItWorks from './components/sections/HowItWorks.jsx';
import SearchDemo from './components/sections/SearchDemo.jsx';
import ForBusinesses from './components/sections/ForBusinesses.jsx';
import TrustSection from './components/sections/TrustSection.jsx';
import Testimonials from './components/sections/Testimonials.jsx';
import FaqSection from './components/sections/FaqSection.jsx';
import FinalCta from './components/sections/FinalCta.jsx';
import ToastContainer from './components/ui/Toast.jsx';

function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {/* Header stays outside the smooth-scroll wrapper so its sticky/fixed positioning is unaffected. */}
      <Header />
      {/* Reserves the fixed header's height so the hero starts below it. */}
      <div aria-hidden="true" style={{ height: 'var(--header-height)' }} />
      <SmoothScroll>
        <main id="main">
          <Hero />
          <Marquee />
          <StatsBar />
          <ComingSoon />
          <NotifyForm />
          <HowItWorks />
          <SearchDemo />
          <ForBusinesses />
          <TrustSection />
          <Testimonials />
          <FaqSection />
          <FinalCta />
        </main>
        <Footer />
      </SmoothScroll>
      {/* Global toast notifications, rendered outside the transformed content so position:fixed works. */}
      <ToastContainer />
    </>
  );
}

export default App;
