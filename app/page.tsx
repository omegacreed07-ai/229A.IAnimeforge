"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowRight, Bell, BookOpen, Check, ChevronDown, Clapperboard,
  Clock3, Compass, Film, FolderOpen, Heart, ImagePlus, Layers3, Menu, MessageCircle,
  MoreHorizontal, Music2, Play, Plus, Search, Settings2, Sparkles, Upload, Users, WandSparkles,
  X, Zap,
} from "lucide-react";

type View = "Studio" | "Projects" | "Storyboard" | "Anime Universe";
type Scene = { title: string; location: string; beat: string; mood: string; approved: boolean };

const initialScenes: Scene[] = [
  { title: "The Last Train", location: "East Kisaragi Station · Night", beat: "Mika waits alone as the final train approaches through the rain.", mood: "Tension", approved: true },
  { title: "A Familiar Voice", location: "Platform 4 · Night", beat: "A voice calls Mika by name. She turns, startled, searching the empty platform.", mood: "Unease", approved: false },
  { title: "The Red Umbrella", location: "Platform 4 · Night", beat: "Ren steps from the shadows and offers the umbrella. Their eyes meet.", mood: "Emotional", approved: false },
  { title: "Departure", location: "Train interior · Night", beat: "The doors close. Mika looks back through the window as the station disappears.", mood: "Melancholy", approved: false },
];

const projects = [
  { title: "The Last Train to Kisaragi", genre: "Supernatural · Drama", chapters: 12, status: "In production", art: "art-train", initials: "KT" },
  { title: "Ember Crown", genre: "Fantasy · Action", chapters: 8, status: "Writing", art: "art-ember", initials: "EC" },
  { title: "Blue Hour Club", genre: "Slice of life · Romance", chapters: 5, status: "Published", art: "art-blue", initials: "BH" },
];

const navItems: { label: View; icon: typeof Clapperboard }[] = [
  { label: "Studio", icon: Clapperboard }, { label: "Projects", icon: FolderOpen },
  { label: "Storyboard", icon: Layers3 }, { label: "Anime Universe", icon: Compass },
];

export default function Home() {
  const [view, setView] = useState<View>("Studio");
  const [scenes, setScenes] = useState(initialScenes);
  const [showChapter, setShowChapter] = useState(false);
  const [showProject, setShowProject] = useState(false);
  const [chapterText, setChapterText] = useState("");
  const [projectName, setProjectName] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const approvedCount = scenes.filter((scene) => scene.approved).length;
  const filteredProjects = useMemo(() => projects.filter((project) => project.title.toLowerCase().includes(query.toLowerCase())), [query]);

  function createProject() {
    if (!projectName.trim()) return;
    setNotice(`“${projectName.trim()}” is ready for its first chapter.`);
    setProjectName("");
    setShowProject(false);
    window.setTimeout(() => setNotice(""), 3500);
  }

  function analyzeChapter() {
    if (!chapterText.trim()) return;
    setNotice("Chapter saved. Connect a story-analysis provider to generate a chapter-specific storyboard.");
    setShowChapter(false);
    setChapterText("");
    setView("Storyboard");
    window.setTimeout(() => setNotice(""), 5000);
  }

  function toggleApproval(index: number) {
    setScenes((current) => current.map((scene, i) => i === index ? { ...scene, approved: !scene.approved } : scene));
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" onClick={() => setView("Studio")}>
          <span className="brand-mark"><span /></span><span className="brand-name">ANIME<span>FORGE</span><small>AI CREATOR STUDIO</small></span>
        </a>
        <div className="workspace-label">WORKSPACE <ChevronDown size={13} /></div>
        <div className="workspace-card"><div className="workspace-avatar">A</div><div><strong>Akira’s Studio</strong><small>Creator plan</small></div><MoreHorizontal size={17} className="muted-icon" /></div>
        <div className="nav-caption">CREATE</div>
        <nav className="primary-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => <button key={label} className={`nav-link ${view === label ? "active" : ""}`} onClick={() => setView(label)}><Icon size={17} strokeWidth={1.8} /><span>{label}</span>{label === "Storyboard" && <span className="nav-count">4</span>}</button>)}
        </nav>
        <div className="nav-caption projects-caption">YOUR PROJECTS <button aria-label="Create project" onClick={() => setShowProject(true)}><Plus size={15} /></button></div>
        <div className="mini-project-list">{projects.slice(0, 3).map((project) => <button key={project.title} onClick={() => setView("Projects")}><span className={`mini-cover ${project.art}`}>{project.initials}</span><span>{project.title}</span></button>)}</div>
        <div className="sidebar-bottom"><div className="plan-card"><div className="plan-icon"><Zap size={15} /></div><strong>Make more with Forge</strong><p>Unlock longer episodes and more generations.</p><button onClick={() => setNotice("Plans are coming soon.")}>Explore plans <ArrowRight size={13} /></button></div><button className="nav-link settings-link"><Settings2 size={17} /><span>Settings</span></button><div className="profile-row"><div className="profile-avatar">AK</div><div><strong>Akira K.</strong><small>@akirastories</small></div><MoreHorizontal size={18} className="muted-icon" /></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><button className="mobile-menu" aria-label="Open menu"><Menu size={20} /></button><div className="breadcrumb">Creator Studio <span>/</span> <strong>{view}</strong></div><div className="top-actions"><label className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your studio" aria-label="Search your studio" /><kbd>⌘ K</kbd></label><button className="icon-button" aria-label="Notifications" onClick={() => setNotice("You’re all caught up.")}><Bell size={18} /><i /></button><div className="top-avatar">AK</div></div></header>
        <div className="content">
          {notice && <div className="toast"><Sparkles size={16} />{notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={15} /></button></div>}
          {view === "Studio" && <StudioView setView={setView} setShowProject={setShowProject} setShowChapter={setShowChapter} />}
          {view === "Projects" && <ProjectsView items={filteredProjects} setShowProject={setShowProject} />}
          {view === "Storyboard" && <StoryboardView scenes={scenes} approvedCount={approvedCount} toggleApproval={toggleApproval} setShowChapter={setShowChapter} />}
          {view === "Anime Universe" && <UniverseView />}
        </div>
      </section>

      {showProject && <div className="modal-backdrop" onClick={() => setShowProject(false)}><div className="modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setShowProject(false)} aria-label="Close"><X size={18} /></button><div className="modal-kicker"><Sparkles size={15} /> START SOMETHING NEW</div><h2>Create a new project</h2><p>Every great anime begins with a world worth exploring.</p><label className="field-label">PROJECT TITLE<input autoFocus value={projectName} onChange={(event) => setProjectName(event.target.value)} onKeyDown={(event) => event.key === "Enter" && createProject()} placeholder="e.g. The Last Train to Kisaragi" /></label><label className="field-label">GENRE<select defaultValue=""><option value="" disabled>Choose a genre</option><option>Action & Adventure</option><option>Fantasy</option><option>Drama</option><option>Romance</option><option>Sci-fi</option><option>Slice of life</option></select></label><button className="button button-primary full-button" onClick={createProject}>Create project <ArrowRight size={16} /></button></div></div>}
      {showChapter && <div className="modal-backdrop" onClick={() => setShowChapter(false)}><div className="modal chapter-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setShowChapter(false)} aria-label="Close"><X size={18} /></button><div className="modal-kicker"><BookOpen size={15} /> CHAPTER WORKSPACE</div><h2>Bring your chapter in</h2><p>Paste your draft to save it to the project. Analysis and generation require a configured AI provider.</p><label className="field-label">CHAPTER TITLE<input placeholder="Chapter 1: The beginning" /></label><label className="field-label">CHAPTER TEXT<textarea value={chapterText} onChange={(event) => setChapterText(event.target.value)} placeholder="Paste or write your chapter here…" rows={8} /></label><div className="upload-drop"><Upload size={19} /><span><strong>Upload a manuscript</strong> PDF, DOCX or TXT · coming soon</span></div><button className="button button-primary full-button" disabled={!chapterText.trim()} onClick={analyzeChapter}>Save chapter draft <ArrowRight size={16} /></button></div></div>}
    </main>
  );
}

function StudioView({ setView, setShowProject, setShowChapter }: { setView: (view: View) => void; setShowProject: (show: boolean) => void; setShowChapter: (show: boolean) => void }) {
  return <>
    <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot" /> YOUR CREATIVE UNIVERSE</div><h1>Good morning, Akira <span>✦</span></h1><p>Your next story is waiting to become something extraordinary.</p></div><button className="button button-primary" onClick={() => setShowProject(true)}><Plus size={17} /> Create new project</button></div>
    <section className="hero-banner"><div className="hero-art"><div className="hero-orb" /><div className="hero-moon" /><div className="hero-silhouette silhouette-one" /><div className="hero-silhouette silhouette-two" /><div className="hero-city" /><div className="hero-grain" /></div><div className="hero-content"><div className="hero-tag"><Sparkles size={13} /> YOUR STUDIO, YOUR RULES</div><h2>From the page<br />to the <em>screen.</em></h2><p>Build your universe. Shape every scene.<br />Bring the story only you can tell to life.</p><button className="button button-light" onClick={() => setShowChapter(true)}>Start with a chapter <ArrowRight size={15} /></button></div><div className="hero-side-note">01 / THE CREATOR’S JOURNEY</div><div className="hero-index">AF<span>✳</span>01</div></section>
    <div className="section-heading"><div><div className="eyebrow">AT A GLANCE</div><h2>Your studio pulse</h2></div><button className="text-button" onClick={() => setView("Projects")}>View analytics <ArrowRight size={14} /></button></div>
    <section className="stats-grid"><StatCard label="Active projects" value="03" change="2 in production" icon={<FolderOpen size={17} />} /><StatCard label="Chapters written" value="25" change="+4 this month" icon={<BookOpen size={17} />} /><StatCard label="Scenes approved" value="18" change="Across 3 storyboards" icon={<Check size={17} />} /><StatCard label="Universe followers" value="1.2k" change="+12% this week" icon={<Users size={17} />} /></section>
    <div className="section-heading project-heading"><div><div className="eyebrow">KEEP THE MOMENTUM</div><h2>In your studio</h2></div><button className="text-button" onClick={() => setView("Projects")}>All projects <ArrowRight size={14} /></button></div>
    <section className="project-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}<button className="new-project-card" onClick={() => setShowProject(true)}><span className="new-project-icon"><Plus size={22} /></span><strong>Start a new universe</strong><small>A blank canvas is full of possibility.</small><span className="new-project-link">Create project <ArrowRight size={14} /></span></button></section>
    <div className="bottom-grid"><section className="activity-card"><div className="card-heading"><div><div className="eyebrow">RECENT ACTIVITY</div><h3>Back in the flow</h3></div><button className="dots-button" aria-label="More activity options"><MoreHorizontal size={18} /></button></div><ActivityRow icon={<BookOpen size={15} />} color="purple" title="Chapter 12 updated" detail="The Last Train to Kisaragi · 2h ago" /><ActivityRow icon={<Check size={15} />} color="green" title="Scene 01 approved" detail="Storyboard · The Last Train to Kisaragi · 5h ago" /><ActivityRow icon={<Music2 size={15} />} color="blue" title="New soundtrack added" detail="Ember Crown · Yesterday" /></section><section className="quick-card"><div className="quick-decoration"><WandSparkles size={21} /></div><div className="eyebrow">A LITTLE CREATOR MAGIC</div><h3>Make the first frame count.</h3><p>Drop in a chapter and start shaping it into scenes, one moment at a time.</p><button className="button button-outline" onClick={() => setShowChapter(true)}>Upload a chapter <Upload size={14} /></button></section></div>
    <footer className="footer-note">ANIMEFORGE AI <span>·</span> YOUR STORY. YOUR VISION. YOUR ANIME.</footer>
  </>;
}

function StatCard({ label, value, change, icon }: { label: string; value: string; change: string; icon: React.ReactNode }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><div className="stat-value">{value}</div><div className="stat-change"><ArrowDownRight size={13} />{change}</div></article>;
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  return <article className="project-card"><div className={`project-art ${project.art}`}><div className="art-glow" /><span className="project-number">0{index + 1}</span><span className="art-initials">{project.initials}</span><span className="project-status"><i />{project.status}</span><button className="art-more" aria-label={`More options for ${project.title}`}><MoreHorizontal size={17} /></button>{index === 0 && <div className="art-scenery"><span /><span /><span /></div>}</div><div className="project-info"><div><h3>{project.title}</h3><p>{project.genre}</p></div><button className="project-open" aria-label={`Open ${project.title}`}><ArrowRight size={16} /></button></div><div className="project-meta"><span><BookOpen size={13} />{project.chapters} chapters</span><span><Clock3 size={13} />Edited recently</span></div></article>;
}

function ActivityRow({ icon, color, title, detail }: { icon: React.ReactNode; color: string; title: string; detail: string }) {
  return <div className="activity-row"><span className={`activity-icon ${color}`}>{icon}</span><div><strong>{title}</strong><small>{detail}</small></div><ArrowRight size={14} className="activity-arrow" /></div>;
}

function ProjectsView({ items, setShowProject }: { items: typeof projects; setShowProject: (show: boolean) => void }) {
  return <><div className="page-title-row"><div><div className="eyebrow">YOUR STORY WORLDS</div><h1>All projects</h1><p>Every universe you’re bringing to life, in one place.</p></div><button className="button button-primary" onClick={() => setShowProject(true)}><Plus size={17} /> Create project</button></div><div className="filter-row"><button className="filter-chip selected">All projects <span>03</span></button><button className="filter-chip">In production</button><button className="filter-chip">Writing</button><button className="filter-chip">Published</button></div>{items.length ? <div className="project-grid projects-page-grid">{items.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div> : <div className="empty-state"><Search size={22} /><h3>No matching projects</h3><p>Try a different search term.</p></div>}</>;
}

function StoryboardView({ scenes, approvedCount, toggleApproval, setShowChapter }: { scenes: Scene[]; approvedCount: number; toggleApproval: (index: number) => void; setShowChapter: (show: boolean) => void }) {
  return <><div className="page-title-row storyboard-title"><div><div className="eyebrow">DIRECTOR’S WORKSPACE</div><h1>Scene by scene.</h1><p>Review the visual plan before moving into production.</p></div><button className="button button-primary" onClick={() => setShowChapter(true)}><Plus size={16} /> Add chapter</button></div><section className="storyboard-project"><div className="storyboard-cover art-train"><span>KT</span></div><div className="storyboard-project-copy"><div className="eyebrow">THE LAST TRAIN TO KISARAGI</div><h2>Chapter 01 <span>·</span> The Last Train</h2><p>4 scenes <span>·</span> 06:42 estimated <span>·</span> Updated 2 hours ago</p></div><div className="progress-block"><div className="progress-label"><span>Scene approvals</span><strong>{approvedCount}/{scenes.length}</strong></div><div className="progress-track"><span style={{ width: `${(approvedCount / scenes.length) * 100}%` }} /></div></div><button className="dots-button" aria-label="Storyboard options"><MoreHorizontal size={19} /></button></section><div className="storyboard-tools"><div className="eyebrow">STORYBOARD SEQUENCE</div><div className="storyboard-tools-right"><span><span className="legend-dot approved-dot" />Approved</span><span><span className="legend-dot pending-dot" />Needs review</span><button className="button button-outline compact-button"><Play size={14} /> Preview board</button></div></div><section className="scene-list">{scenes.map((scene, index) => <article className={`scene-card ${scene.approved ? "scene-approved" : ""}`} key={scene.title}><div className={`scene-preview scene-preview-${index + 1}`}><span className="scene-index">SCENE 0{index + 1}</span><div className="preview-horizon" /><button className="preview-play" aria-label={`Preview scene ${index + 1}`}><Play size={16} fill="currentColor" /></button><span className="preview-duration">01:24</span></div><div className="scene-details"><div className="scene-topline"><span className="scene-location"><Compass size={13} />{scene.location}</span><span className={`scene-mood mood-${scene.mood.toLowerCase()}`}>{scene.mood}</span></div><h3>{scene.title}</h3><p>{scene.beat}</p><div className="scene-meta"><span><Film size={13} />Visual direction ready</span><span><MessageCircle size={13} />Dialogue mapped</span><span><Music2 size={13} />Music cue suggested</span></div><div className="scene-actions"><button className="text-button"><Settings2 size={14} /> Edit direction</button><button className={`approve-button ${scene.approved ? "is-approved" : ""}`} onClick={() => toggleApproval(index)}>{scene.approved ? <><Check size={14} /> Approved</> : <>Approve scene <ArrowRight size={14} /></>}</button></div></div></article>)}</section><div className="storyboard-disclaimer"><Sparkles size={15} /><span>This is a sample storyboard for the prototype. Connect an AI story-analysis service to generate scenes from your own chapter.</span></div></>;
}

function UniverseView() {
  return <><div className="universe-hero"><div className="universe-art"><div className="universe-sun" /><div className="universe-landscape" /><span className="universe-art-label">ANIME UNIVERSE · DISCOVER ORIGINAL STORIES</span></div><div className="universe-overlay"><div className="eyebrow"><span className="live-dot" /> THE WORLD IS YOURS TO EXPLORE</div><h1>Find your next<br /><em>favorite universe.</em></h1><p>Original stories. Independent creators.<br />Worlds you won’t find anywhere else.</p><div className="universe-actions"><button className="button button-light"><Compass size={16} /> Explore stories</button><button className="button button-glass"><Play size={15} /> Watch trailer</button></div></div></div><div className="universe-toolbar"><div><div className="eyebrow">MADE BY CREATORS, FOR FANS</div><h2>Anime Universe</h2></div><div className="universe-search"><Search size={16} /><input placeholder="Search titles, genres, creators…" /></div></div><div className="discovery-tags"><button className="discovery-tag active">For you</button><button className="discovery-tag">Action</button><button className="discovery-tag">Fantasy</button><button className="discovery-tag">Romance</button><button className="discovery-tag">Sci-fi</button><button className="discovery-tag">Slice of life</button><button className="discovery-tag">Horror</button></div><div className="section-heading universe-section-heading"><div><div className="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Continue watching</h2></div><button className="text-button">Your watchlist <Heart size={14} /></button></div><div className="universe-cards">{[{ title: "The Last Train to Kisaragi", genre: "Supernatural · Drama", art: "art-train", progress: 66, ep: "Episode 03 · The Platform" }, { title: "Ember Crown", genre: "Fantasy · Action", art: "art-ember", progress: 31, ep: "Episode 01 · Ashes Awaken" }, { title: "Blue Hour Club", genre: "Slice of life · Romance", art: "art-blue", progress: 0, ep: "Episode 06 · After the Rain" }].map((item) => <article className="universe-card" key={item.title}><div className={`universe-card-art ${item.art}`}><span className="universe-card-mark">ANIMEFORGE ORIGINAL</span><button className="universe-play"><Play size={17} fill="currentColor" /></button><span className="universe-episode">{item.ep}</span></div><div className="universe-card-info"><div><h3>{item.title}</h3><p>{item.genre}</p></div><button className="dots-button" aria-label="More options"><MoreHorizontal size={17} /></button></div><div className="watch-progress"><span style={{ width: `${item.progress}%` }} /></div></article>)}</div><section className="creator-banner"><div className="creator-banner-icon"><ImagePlus size={20} /></div><div><div className="eyebrow">HAVE A STORY TO SHARE?</div><h3>Your universe belongs here.</h3><p>Build your world in Creator Studio and invite the world in.</p></div><button className="button button-outline">Enter Creator Studio <ArrowRight size={15} /></button></section></>;
}
