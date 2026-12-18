
import Navigation from "./sections/navigation/App.jsx";
import "./sections/navigation/style.css";

import Hero from "./sections/hero/App.jsx";
import "./sections/hero/style.css";

import CustomerLogos from "./sections/customer-logos/App.jsx";
import "./sections/customer-logos/style.css";

import AiEnabledFramework from "./sections/ai-enabled-framework/App.jsx";
import "./sections/ai-enabled-framework/style.css";

import FrameworkFeatures from "./sections/framework-features/App.jsx";
import "./sections/framework-features/style.css";

import CloudDeploymentAndPreview from "./sections/cloud-deployment-and-preview/App.jsx";
import "./sections/cloud-deployment-and-preview/style.css";

import NightwatchAndFrontEnd from "./sections/nightwatch-and-front-end/App.jsx";
import "./sections/nightwatch-and-front-end/style.css";

import CreateWithoutLimits from "./sections/create-without-limits/App.jsx";
import "./sections/create-without-limits/style.css";

import DeveloperTestimonials from "./sections/developer-testimonials/App.jsx";
import "./sections/developer-testimonials/style.css";

import AmsterdamCommunityEvent from "./sections/amsterdam-community-event/App.jsx";
import "./sections/amsterdam-community-event/style.css";

import FooterLinksAndNewsletter from "./sections/footer-links-and-newsletter/App.jsx";
import "./sections/footer-links-and-newsletter/style.css";

import ContactForm from "./ContactForm.jsx";

import LaravelWordmark from "./sections/laravel-wordmark/App.jsx";
import "./sections/laravel-wordmark/style.css";


export default function App() {
  return (
    <>
      <div className="navigation-root">
        <Navigation />
      </div>

      <div className="hero-root">
        <Hero />
      </div>

      <div className="customer-logos-root">
        <CustomerLogos />
      </div>

      <div className="ai-enabled-framework-root">
        <AiEnabledFramework />
      </div>

      <div className="framework-features-root">
        <FrameworkFeatures />
      </div>

      <div className="cloud-deployment-and-preview-root">
        <CloudDeploymentAndPreview />
      </div>

      <div className="nightwatch-and-front-end-root">
        <NightwatchAndFrontEnd />
      </div>

      <div className="create-without-limits-root">
        <CreateWithoutLimits />
      </div>

      <div className="developer-testimonials-root">
        <DeveloperTestimonials />
      </div>

      <div className="amsterdam-community-event-root">
        <AmsterdamCommunityEvent />
      </div>

      <div className="footer-links-and-newsletter-root">
        <FooterLinksAndNewsletter />
      </div>

      <div className="contact-form-root">
        <ContactForm />
      </div>

      <div className="laravel-wordmark-root">
        <LaravelWordmark />
      </div>
    </>
  );
}
