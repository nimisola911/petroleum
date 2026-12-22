import { useState } from 'react'
import './oil.css'
import {
  Building2,
  ChartNoAxesCombined,
  Globe2,
  Rocket,
  Sprout,
  Zap,
} from "lucide-react";

const topics = [
  { name: "Sustainable Energy", icon: Rocket },
  { name: "Corporate Responsibility", icon: Building2 },
  { name: "Global Energy Markets", icon: ChartNoAxesCombined },
  { name: "Regulatory Updates", icon: Zap },
  { name: "Renewable Integration", icon: Globe2 },
  { name: "Oil & Gas Innovations", icon: Sprout },
];

function Oil() {
  const [activeTopic, setActiveTopic] = useState("Startup");
  const [status, setStatus] = useState("");

  const selectTopic = (topic) => {
    setActiveTopic(topic);
    setStatus(`Showing ${topic} stories`);
  };
  return (
    <main className="page">
      <section className="news-board" aria-label="Oil and gas news">
        <div className="latest-news">
          <h1 className="section-title">Latest News</h1>

          <article className="featured-card" id="article">
            <img
              className="featured-image"
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=85"
              alt="Industrial oil and gas facility"
            />
            <div className="featured-content">
              <p className="byline">
                By <strong>John Doe</strong> <span aria-hidden="true">|</span>{" "}
                May 13, 2022
              </p>
              <h2 className="article-title">
                ExxonMobil announces first-quarter 2024 results
              </h2>
              <p className="article-summary">
                ExxonMobil&apos;s three primary businesses provide products that
                create modern life, including energy, chemicals and lubricants.
                We are proud of our efforts to help meet the world&apos;s growing
                demand for energy while advancing solutions for a lower carbon
                future.
              </p>
              <a
                className="read-more"
                href="#article"
                aria-label="Read the full ExxonMobil article"
              >
                Read More <span aria-hidden="true">›</span>
              </a>
            </div>
          </article>
        </div>

        <aside className="trending" aria-labelledby="trending-title">
          <div className="trending-header">
            <h2 className="section-title" id="trending-title">
              Trending Topics
            </h2>
            <button
              className="view-all"
              type="button"
              onClick={() => setStatus("Showing all trending topics")}
            >
              View All
            </button>
          </div>

          <ul className="topic-list">
            {topics.map((topic) => {
              const TopicIcon = topic.icon;

              return (
                <li key={topic.name}>
                  <button
                    className={`topic ${
                      activeTopic === topic.name ? "active" : ""
                    }`}
                    type="button"
                    onClick={() => selectTopic(topic.name)}
                    aria-pressed={activeTopic === topic.name}
                  >
                    <span className="topic-icon" aria-hidden="true">
                      <TopicIcon size={23} strokeWidth={2.2} />
                    </span>
                    <span className="topic-name">{topic.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="status" aria-live="polite">
            {status}
          </p>
        </aside>
      </section>
    </main>
  );
}

export default Oil;
