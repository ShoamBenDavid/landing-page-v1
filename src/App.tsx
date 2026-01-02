import Header from './components/Header';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import Pricing from './components/Pricing';
import WorkEverywhere from './components/WorkEverywhere';
import DataSecurity from './components/DataSecurity';
import Sponsors from './components/Sponsors';
import AppsIntegration from './components/AppsIntegration';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <FeatureSection
        title="Project Management"
        highlightedWord="Management"
        description="Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note."
        buttonText="Try Whitepace Free →"
      />
      <FeatureSection
        title="Work together"
        highlightedWord="together"
        description="With whitepace, share your notes with your colleagues and collaborate on them. You can also publish a note to the internet and share the URL with others."
        graphic={true}
        buttonText="Get Started →"
      />
      <FeatureSection
        title="Use as Extension"
        highlightedWord="Extension"
        description="Use whitepace everywhere you access your favorite web browser and use it to take notes, highlight text, and even add bookmarks."
        darkBg={true}
        buttonText="Let's Go →"
      />
      <FeatureSection
        title="Customise it to your needs"
        buttonText="Let's Go →"
        highlightedWord="needs"
        description="Customise the app with plugins, custom themes and multiple text editors (Rich Text or Markdown). Or create your own scripts and plugins using the Extension API."
        imageLeft={true}
      />
      <Pricing />
      <WorkEverywhere />
      <DataSecurity />
      <Sponsors />
      <AppsIntegration />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;
