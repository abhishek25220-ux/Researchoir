
import {
  ArrowRight,
  BrainCircuit,
  BookOpen,
  GraduationCap,
  Network,
  Target,
  Mail,
  ClipboardList,
  UserRound,
  Sparkles,
  Clock3,
  TrendingUp,
  Search,
  Plus,
  Lightbulb,
  Microscope
} from "lucide-react";

const features = [
  {
    id: "profile",
    number: "01",
    title: "Student Profile",
    description: "Build your academic identity with education, skills, projects and interests.",
    icon: UserRound,
    color: "blue",
    tag: "YOUR FOUNDATION"
  },
  {
    id: "discovery",
    number: "02",
    title: "Research Discovery",
    description: "Discover research directions that align with your background and curiosity.",
    icon: BrainCircuit,
    color: "purple",
    tag: "FIND YOUR DIRECTION"
  },
  {
    id: "interdisciplinary",
    number: "03",
    title: "Interdisciplinary Explorer",
    description: "Uncover connections between different fields and emerging research areas.",
    icon: Network,
    color: "cyan",
    tag: "EXPLORE CONNECTIONS"
  },
  {
    id: "papers",
    number: "04",
    title: "Research Explorer",
    description: "Explore academic papers, research gaps, foundational work and questions.",
    icon: BookOpen,
    color: "green",
    tag: "EXPLORE KNOWLEDGE"
  },
  {
    id: "professors",
    number: "05",
    title: "Professor Discovery",
    description: "Find relevant professors, research groups and academic laboratories.",
    icon: GraduationCap,
    color: "orange",
    tag: "FIND MENTORS"
  },
  {
    id: "compatibility",
    number: "06",
    title: "Research Compatibility",
    description: "Understand how your skills and interests connect with research directions.",
    icon: Target,
    color: "pink",
    tag: "MATCH YOUR POTENTIAL"
  },
  {
    id: "outreach",
    number: "07",
    title: "Outreach Copilot",
    description: "Prepare personalized academic emails based on verified research evidence.",
    icon: Mail,
    color: "yellow",
    tag: "BUILD CONNECTIONS"
  },
  {
    id: "tracker",
    number: "08",
    title: "Application Tracker",
    description: "Keep track of professor outreach, responses, opportunities and deadlines.",
    icon: ClipboardList,
    color: "violet",
    tag: "TRACK YOUR JOURNEY"
  }
];

export default function Home({ navigate }) {
  return (
    <div className="dashboard">

      {/* WELCOME */}

      <section className="welcome-banner">
        <div className="welcome-content">
          <div className="welcome-tag">
            <Sparkles size={14} />
            YOUR RESEARCH JOURNEY STARTS HERE
          </div>

          <h1>
            Welcome to your
            <br />
            <span>research universe.</span>
          </h1>

          <p>
            From discovering what interests you to connecting with
            the right researchers, everything starts here.
          </p>

          <button
            className="welcome-button"
            onClick={() => navigate("profile")}
          >
            Build Your Student Profile
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="welcome-art">
          <img
  src="/images/hero-research.png"
  alt="Student exploring academic research"
  className="welcome-illustration"
/>
          <div className="welcome-orbit orbit-a" />
          <div className="welcome-orbit orbit-b" />
          <div className="welcome-orbit orbit-c" />

          <div className="welcome-center">
            <Microscope size={43} />
          </div>

          <div className="floating-icon float-one">
            <BrainCircuit size={23} />
          </div>
          <div className="floating-icon float-two">
            <BookOpen size={23} />
          </div>
          <div className="floating-icon float-three">
            <Network size={23} />
          </div>
        </div>
      </section>

      {/* STATISTICS */}

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue"><UserRound /></div>
          <div>
            <span>PROFILE STATUS</span>
            <h3>Not started</h3>
            <small>Complete your academic profile</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple"><Lightbulb /></div>
          <div>
            <span>RESEARCH DIRECTIONS</span>
            <h3>Get started</h3>
            <small>Discover potential research areas</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green"><BookOpen /></div>
          <div>
            <span>PAPERS EXPLORED</span>
            <h3>Get started</h3>
            <small>Build your research library</small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange"><GraduationCap /></div>
          <div>
            <span>MENTORS FOUND</span>
            <h3>Get started</h3>
            <small>Discover academic researchers</small>
          </div>
        </div>
      </section>

      {/* FEATURE SECTION */}

      <section className="dashboard-section">

        <div className="section-title-row">
          <div>
            <span className="section-eyebrow">YOUR WORKSPACE</span>
            <h2>Explore Researchoir</h2>
            <p>Everything you need to navigate your research journey.</p>
          </div>

          <span className="module-count">08 MODULES</span>
        </div>

        <div className="module-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <button
                key={feature.id}
                className="module-card"
                onClick={() => navigate(feature.id)}
              >
                <div className="module-top">
                  <div className={`module-icon ${feature.color}`}>
                    <Icon size={23} />
                  </div>
                  <span className="module-number">{feature.number}</span>
                </div>

                <span className="module-tag">{feature.tag}</span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="module-bottom">
                  <span>Open module</span>
                  <ArrowRight size={17} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* RESEARCH DIRECTIONS */}

      <section className="dashboard-section">

        <div className="section-title-row">
          <div>
            <span className="section-eyebrow">DISCOVER POSSIBILITIES</span>
            <h2>Explore research domains</h2>
            <p>Start exploring fields you may want to investigate.</p>
          </div>
          <img
  src="/images/bulb.webp"
  alt="Lightbulb representing research ideas"
  className="direction-illustration"
/>
<img
  src="/images/plates(1).webp"
  alt="Academic research resources"
  className="resources-illustration"
/>

          <button
            className="text-action"
            onClick={() => navigate("discovery")}
          >
            Explore all <ArrowRight size={15} />
          </button>
        </div>

        <div className="domain-grid">
          {[
            { name: "Artificial Intelligence", category: "COMPUTING", icon: BrainCircuit , image: "/images/domain-ai.png" },
            { name: "Sustainable Technology", category: "SUSTAINABILITY", icon: TrendingUp , image: "/images/domain-sustainability.png" },
            { name: "Robotics & Automation", category: "ENGINEERING", icon: Network , image: "/images/domain-robotics.png" },
            { name: "Computational Science", category: "INTERDISCIPLINARY", icon: Microscope , image: "/images/domain-computational.png" }
          ].map((domain) => {
            const Icon = domain.icon;
            return (
              <button
                className="domain-card"
                key={domain.name}
                onClick={() => navigate("discovery")}
              >
                <img
  src={domain.image}
  alt={domain.name}
  className="domain-card-image"
/>
                <span>{domain.category}</span>
                <strong>{domain.name}</strong>
                <ArrowRight size={16} className="domain-arrow" />
              </button>
            );
          })}
        </div>
        <p className="demo-note">
          <Sparkles size={13} />
          Example research domains. Personalized recommendations will
          appear after you complete your student profile.
        </p>
      </section>

      {/* BOTTOM SECTION */}

      <section className="bottom-grid">

        <div className="activity-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">YOUR WORKSPACE</span>
              <h3>Recent activity</h3>
              
            </div>
            
            <img
  src="/images/notebook.webp"
  alt="Research notebook"
  className="recent-activity-image"
/>

            <Clock3 size={20} />
          </div>

          <div className="empty-activity">
            <div className="empty-icon"><Clock3 size={25} /></div>
            <img
  src="/images/campus.webp"
  alt="University research campus"
  className="campus-illustration"
/>
            <strong>Your research journey is waiting.</strong>
            <p>Activities will appear here as you explore topics, papers and professors.</p>
          </div>
          
        </div>

        <div className="quick-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">QUICK ACTIONS</span>
              <h3>Jump right in</h3>
            </div>
            <Sparkles size={20} />
          </div>

          <button onClick={() => navigate("profile")}>
            <Plus size={18} />
            <span>Create student profile</span>
            <ArrowRight size={16} />
          </button>

          <button onClick={() => navigate("discovery")}>
            <Search size={18} />
            <span>Discover research topics</span>
            <ArrowRight size={16} />
          </button>

          <button onClick={() => navigate("professors")}>
            <GraduationCap size={18} />
            <span>Find professors</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </section>

    </div>
  );
}
