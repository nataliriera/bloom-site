import React, { useEffect } from "react";
import { Link } from "react-router-dom";

import midnightNoir from "../assets/walls/midnight-noir.jpg";
import fallIntoWellness from "../assets/events/fall-into-wellness-setup.jpg";
import fullBloomSetup from "../assets/home/full-bloom-setup.jpg";
import happilyEverAfterNeon from "../assets/styling/happily-ever-after-neon.jpg";
import {
  BloomPageHero,
  BloomSectionHead,
  BloomCtaBand,
} from "../components/BloomLayout.jsx";

const packages = [
  {
    title: "The Full Bloom Setup",
    price: "Custom Quote",
    body: "Ivory crossed-drape backdrop + 2 tall faux-floral arrangements, styled for your venue. Setup & breakdown included in every rental. Delivery quoted separately by venue. A 50% deposit reserves the date.",
  },
  {
    title: "The Full Bloom Setup + Flower Wall",
    price: "Custom Quote",
    body: "The Full Bloom Setup (ivory crossed-drape backdrop + 2 tall faux-floral arrangements), plus your choice of flower wall as the centerpiece. Setup & breakdown included in every rental. Delivery quoted separately by venue. A 50% deposit reserves the date.",
  },
];

function PageMeta() {
  useEffect(() => {
    const title =
      "Floral Styling & Event Design | Bloom Flower Wall Rentals, Clermont, FL";
    const desc =
      "Bloom creates beautiful ceremony florals, faux floral arrangements, draping, centerpieces, and styled backdrops for celebrations across Central Florida.";
    document.title = title;
    const setMeta = (sel, attr, val) => {
      let el = document.querySelector(sel);
      if (!el) {
        el = document.createElement("meta");
        document.head.appendChild(el);
      }
      el.setAttribute(attr, val);
    };
    setMeta('meta[name="description"]', "content", desc);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", desc);
    setMeta(
      'meta[property="og:url"]',
      "content",
      "https://bloomflowerwallrentals.com/styling"
    );
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", desc);
    let canon = document.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement("link");
      canon.rel = "canonical";
      document.head.appendChild(canon);
    }
    canon.href = "https://bloomflowerwallrentals.com/styling";
  }, []);
  return null;
}

const services = [
  {
    title: "Ceremony Floral Styling",
    body: "Floral arches, aisle arrangements, and romantic floral accents for wedding ceremonies and special moments.",
    image: fallIntoWellness,
    alt: "Ceremony floral styling with white flower wall and tall arrangements",
  },
  {
    title: "Faux Floral Arrangements",
    body: "Elegant faux floral arrangements, statement floral pieces, and lush floral designs tailored to each celebration.",
  },
  {
    title: "Centerpieces & Table Décor",
    body: "Floral table runners, centerpieces, candle holders, and decorative details that bring a cohesive look to reception tables.",
  },
  {
    title: "Draping & Styled Backdrops",
    body: "Soft fabric draping for sweetheart tables, ceremonies, and reception spaces, along with custom floral backdrops.",
    image: fullBloomSetup,
    alt: "Ivory crossed-drape backdrop with tall floral arrangements",
  },
  {
    title: "Custom Signage & LED",
    body: "Personalized signage and LED accents that complement our flower walls and event décor.",
    image: happilyEverAfterNeon,
    alt: "Happily Ever After neon sign on a colorful flower wall",
  },
  {
    title: "Corporate & Special Events",
    body: "Elegant floral installations and custom styling for brand events, celebrations, and special occasions.",
    image: midnightNoir,
    alt: "Midnight Noir floral installation for a special event",
  },
];

const fauxBenefits = [
  {
    title: "Beautiful Value",
    body: "Enjoy a lush, romantic floral look without the cost of sourcing every bloom fresh.",
  },
  {
    title: "Lasting Beauty",
    body: "Florals that stay beautiful from the first photo to the last dance, without wilting.",
  },
  {
    title: "Timeless Style",
    body: "Thoughtfully designed faux floral arrangements in beautiful colors and styles, created to complement your celebration.",
  },
];

export default function Styling() {
  return (
    <div className="bloom-page">
      <PageMeta />

      <BloomPageHero
        label="Styling"
        title="More than a flower wall"
        text="From romantic ceremony florals and elegant centerpieces to custom draping and styled backdrops, Bloom creates beautiful details for life's most meaningful celebrations."
        ctaLabel="Tell Us About Your Event"
      />

      <section className="bloom-packages" aria-label="Signature packages">
        <div className="bloom-wrap">
          <BloomSectionHead
            label="Signature Packages"
            title="Thoughtfully Styled for Your Celebration"
            text="Two complete setups for ceremonies and photo moments. Pricing depends on your event location, design, and setup requirements."
          />
          <div className="bloom-packages-grid">
            {packages.map((pkg) => (
              <article key={pkg.title} className="bloom-package-card">
                <h3 className="bloom-package-card__title">{pkg.title}</h3>
                <p className="bloom-package-card__price">{pkg.price}</p>
                <p className="bloom-package-card__body">{pkg.body}</p>
                <Link to="/contact" className="bloom-btn bloom-btn--gold">
                  Check Availability
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bloom-section" aria-label="Styling services">
        <div className="bloom-wrap">
          <BloomSectionHead
            label="What we create"
            title="A complete visual moment"
            text="From ceremony florals to styled reception details, each piece is crafted with high-end faux florals designed to photograph like fresh."
          />
          <ul className="bloom-service-list">
            {services.map((service, i) => (
              <li
                key={service.title}
                className={`bloom-service-row${service.image ? "" : " bloom-service-row--text"}`}
              >
                <p className="bloom-service-row__num">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="bloom-service-row__copy">
                  <h3 className="bloom-h3">{service.title}</h3>
                  <p className="bloom-text">{service.body}</p>
                </div>
                {service.image && (
                  <div className="bloom-service-row__thumb">
                    <img src={service.image} alt={service.alt} loading="lazy" />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="bloom-section bloom-section--deep"
        aria-label="The beauty of faux florals"
      >
        <div className="bloom-wrap">
          <BloomSectionHead
            label="Why Choose Faux Florals"
            title="The Beauty of Faux Florals"
            text="All the romance of beautiful blooms, with thoughtful benefits for your celebration."
          />
          <div className="bloom-faux-grid">
            {fauxBenefits.map((item) => (
              <article key={item.title} className="bloom-faux-card">
                <span className="bloom-faux-card__mark" aria-hidden="true" />
                <h3 className="bloom-faux-card__title">{item.title}</h3>
                <p className="bloom-text">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="bloom-faux-close">
            Luxury-inspired floral styling, thoughtfully designed for your
            special day.
          </p>
        </div>
      </section>

      <BloomCtaBand />
    </div>
  );
}
