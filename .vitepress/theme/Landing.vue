<script setup lang="ts">
// The annoto.app landing. Static markup; the Home and launcher demos are wired up after mount.
import { onMounted, ref } from "vue";
import { mountLanding } from "./landing-demo.js";

const root = ref<HTMLElement>();
onMounted(() => root.value && mountLanding(root.value));
</script>

<template>
  <div ref="root" class="landing">
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <symbol id="i-box" viewBox="0 0 24 24"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></symbol>
      <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></symbol>
      <symbol id="i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></symbol>
      <symbol id="i-calendar" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>
      <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
      <symbol id="i-checkbox" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></symbol>
      <symbol id="i-grid" viewBox="0 0 24 24"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></symbol>
      <symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></symbol>
      <symbol id="i-mic" viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/></symbol>
      <symbol id="i-wave" viewBox="0 0 24 24"><path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3"/></symbol>
      <symbol id="i-inbox" viewBox="0 0 24 24"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></symbol>
      <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></symbol>
      <symbol id="i-lock" viewBox="0 0 24 24"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></symbol>
      <symbol id="i-download" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></symbol>
      <symbol id="i-tag" viewBox="0 0 24 24"><path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r=".5"/></symbol>
      <symbol id="i-file" viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></symbol>
      <symbol id="i-monitor" viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/></symbol>
      <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
      <symbol id="i-plug" viewBox="0 0 24 24"><path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/></symbol>
      <symbol id="i-hash" viewBox="0 0 24 24"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></symbol>
      <symbol id="i-mail" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/></symbol>
      <symbol id="i-at" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></symbol>
      <symbol id="i-scan" viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/></symbol>
      <symbol id="i-clipboard" viewBox="0 0 24 24"><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v4M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M21 14H11M15 10l-4 4 4 4"/></symbol>
      <symbol id="i-image" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></symbol>
      <symbol id="i-cpu" viewBox="0 0 24 24"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></symbol>
      <symbol id="i-replay" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></symbol>
      <symbol id="i-arrow-r" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></symbol>
    </svg>
    <main>
      <!-- The page opens like an object in Annoto -->
      <article class="object wrap" id="top">
        <div class="crumbs"><span class="chip c-blue"><svg class="icon"><use href="#i-box"/></svg>App</span><span aria-hidden="true">›</span><span>Annoto</span></div>
        <h1><img src="/logo.svg" alt="">Annoto</h1>
        <nav class="tabs" aria-label="On this page">
          <a href="#top" aria-current="true">Content</a>
          <a href="#home">Home</a>
          <a href="#meetings">Meetings</a>
          <a href="#launcher">Launcher</a>
          <a href="#download">Download</a>
        </nav>
        <dl class="props">
          <dt><svg class="icon"><use href="#i-tag"/></svg>Status</dt><dd><span class="chip c-amber">Alpha</span></dd>
          <dt><svg class="icon"><use href="#i-monitor"/></svg>Runs on</dt><dd><span class="chip c-slate">macOS</span><span class="chip c-slate">Windows</span><span class="chip c-slate">Linux</span></dd>
          <dt><svg class="icon"><use href="#i-cpu"/></svg>Models</dt><dd>Small, open, on your computer</dd>
          <dt><svg class="icon"><use href="#i-user"/></svg>Account</dt><dd>None needed</dd>
          <dt><svg class="icon"><use href="#i-file"/></svg>License</dt><dd>MIT</dd>
        </dl>
        <div class="body">
          <p class="tagline">An app that keeps up with your day.</p>
          <p>Today's <span class="chip c-red"><svg class="icon"><use href="#i-calendar"/></svg>Meetings</span> and <span class="chip c-green"><svg class="icon"><use href="#i-checkbox"/></svg>Tasks</span>, what you left open last week, the <span class="chip c-violet"><svg class="icon"><use href="#i-user"/></svg>People</span> waiting on you, what was decided in your calls. Annoto gathers them in one place and keeps them in order, so you can stop doing it by hand.</p>
        </div>
        <div class="ctas">
          <a class="btn btn-primary" href="#download"><svg class="icon"><use href="#i-download"/></svg>Download</a>
          <a class="btn btn-ghost" href="/docs/">Read the docs</a>
        </div>
      </article>

      <!-- Home -->
      <section class="story wrap" id="home">
        <div class="sec-head"><span class="chip c-blue"><svg class="icon"><use href="#i-home"/></svg>Home</span><span class="count">one page, every morning</span></div>
        <h2>Open it, and you know what needs you.</h2>
        <p class="sec-lead">The Home is a one-page briefing of your day: meetings, tasks, who is waiting on you and the projects in motion. Your notes fill today. The AI you already use fills the rest, from your chats, mail and trackers.</p>
        <div class="window">
          <div class="win-tabs"><span class="win-tab"><svg class="icon"><use href="#i-home"/></svg>Home</span></div>
          <div class="win-body">
            <aside class="win-side" aria-hidden="true">
              <div class="side-brand"><img src="/logo.svg" alt=""><div>Annoto<small>Local workspace</small></div></div>
              <div class="side-search"><svg class="icon"><use href="#i-search"/></svg>Search everything…</div>
              <div class="side-item is-active"><svg class="icon"><use href="#i-home"/></svg>Home</div>
              <div class="side-item"><svg class="icon"><use href="#i-calendar"/></svg>Daily note</div>
              <div class="side-item"><svg class="icon"><use href="#i-inbox"/></svg>Inbox<span>3</span></div>
              <div class="side-item"><svg class="icon t-green"><use href="#i-checkbox"/></svg>Tasks<span>9</span></div>
              <div class="side-label">Projects</div>
              <div class="side-item"><svg class="icon t-orange"><use href="#i-box"/></svg>Website relaunch</div>
              <div class="side-item"><svg class="icon t-orange"><use href="#i-box"/></svg>Kitchen renovation</div>
              <div class="side-label">People</div>
              <div class="side-item"><svg class="icon t-violet"><use href="#i-user"/></svg>Maya Chen</div>
              <div class="side-item"><svg class="icon t-violet"><use href="#i-user"/></svg>Sam Lee</div>
            </aside>
            <div class="win-main" id="home-demo">
              <div class="brief-head">
                <h3 class="brief-date"><span data-weekday>Monday</span> <span class="muted" data-day>Nov 30</span> <small data-week>Week 49</small></h3>
                <p class="brief-sum" data-summary></p>
              </div>
              <div class="sec-row">
                <h4>Waiting on you <span class="count" data-waiting-count></span></h4>
                <span class="fresh"><i></i>Updated just now</span>
              </div>
              <ul class="waiting" data-waiting></ul>
              <div class="sec-row"><h4>Projects in motion <span class="count">3</span></h4></div>
              <div class="projects" data-projects></div>
            </div>
          </div>
        </div>
        <p class="demo-note">Try it: tick a row when it's handled, and the briefing updates.</p>
        <div class="gallery">
          <div class="card"><span class="chip c-violet"><svg class="icon"><use href="#i-user"/></svg>People</span><h3>Who is waiting on you</h3>
            <p>One row per person, with how long they have waited and the project it belongs to.</p><div class="meta"><span>from</span><b>your chats and mail</b></div></div>
          <div class="card"><span class="chip c-orange"><svg class="icon"><use href="#i-box"/></svg>Projects</span><h3>Projects in motion</h3>
            <p>The next step of each project, what is late, and who is waiting on it.</p><div class="meta"><span>from</span><b>your notes and trackers</b></div></div>
          <div class="card"><span class="chip c-slate"><svg class="icon"><use href="#i-plug"/></svg>MCP</span><h3>Your AI, your sources</h3>
            <p>Any AI client and any connectors. Annoto never talks to them and holds no model key.</p><div class="meta"><span>model key</span><b>not in Annoto</b></div></div>
        </div>
      </section>

      <!-- Your day -->
      <section class="story wrap" id="day">
        <div class="sec-head"><span class="chip c-red"><svg class="icon"><use href="#i-calendar"/></svg>Daily</span><span class="count">one note per day</span></div>
        <h2>Nothing left behind.</h2>
        <p class="sec-lead">Each day has its note: the meetings from your calendar, your tasks and your habits. A to-do you didn't close stays in front of you, day after day, until it's done. A promise from last week can't slip away.</p>
        <div class="days">
          <div class="day is-past">
            <div class="day-head"><span class="chip c-red"><svg class="icon"><use href="#i-calendar"/></svg>Daily</span><b>Monday, Nov 30</b><span class="day-tag">Yesterday</span></div>
            <div class="meeting-row"><span class="time">10:00</span><span>Launch kickoff</span><span class="chip c-magenta"><svg class="icon"><use href="#i-users"/></svg>Meeting note</span></div>
            <ul class="todos">
              <li class="todo is-done"><span class="box" aria-hidden="true"></span><span class="txt">Send <span class="chip c-violet"><svg class="icon"><use href="#i-user"/></svg>Sam Lee</span> the brief</span></li>
              <li class="todo is-done"><span class="box" aria-hidden="true"></span><span class="txt">Book the room for the kickoff</span></li>
              <li class="todo"><span class="box" aria-hidden="true"></span><span class="txt">Draft the launch email</span><span class="tag">still open</span></li>
            </ul>
          </div>
          <div class="day">
            <div class="day-head"><span class="chip c-red"><svg class="icon"><use href="#i-calendar"/></svg>Daily</span><b>Tuesday, Dec 1</b><span class="day-tag">Today</span></div>
            <div class="meeting-row"><span class="time">14:30</span><span>Design review</span><span class="join">Join</span></div>
            <ul class="todos">
              <li class="todo is-carried"><span class="box" aria-hidden="true"></span><span class="txt">Draft the launch email</span><span class="tag tag-accent">overdue · Nov 30</span></li>
              <li class="todo"><span class="box" aria-hidden="true"></span><span class="txt">Water the plants</span></li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Meetings -->
      <section class="story wrap" id="meetings">
        <div class="sec-head"><span class="chip c-magenta"><svg class="icon"><use href="#i-users"/></svg>Meeting</span><span class="count">recorded on this computer</span></div>
        <h2>Click Join. The notes write themselves.</h2>
        <p class="sec-lead">Join opens the call, the meeting note and the recording at once. The transcript appears while people talk, and you can still write your own notes. You get what was decided, who does what, and the key moments.</p>
        <div class="meeting">
          <div class="meeting-top">
            <span class="chip c-magenta"><svg class="icon"><use href="#i-users"/></svg>Meeting</span>
            <b>Launch kickoff</b>
            <span class="rec"><i></i>12:04<span class="rec-sides">You · Others</span></span>
          </div>
          <dl class="props meeting-props">
            <dt>When</dt><dd>Mon, Nov 30 · 10:00</dd>
            <dt>People</dt><dd><span class="chip c-violet"><svg class="icon"><use href="#i-user"/></svg>Maya Chen</span><span class="chip c-violet"><svg class="icon"><use href="#i-user"/></svg>Sam Lee</span></dd>
            <dt>Project</dt><dd><span class="chip c-orange"><svg class="icon"><use href="#i-box"/></svg>Website relaunch</span></dd>
          </dl>
          <div class="meeting-cols">
            <div class="meeting-notes">
              <p class="col-k">Your notes</p>
              <ul><li>Hero copy is the blocker</li><li>Ask Sam about the old blog URLs</li></ul>
            </div>
            <div class="meeting-side">
              <p class="col-k">Transcript</p>
              <ol class="transcript">
                <li><b>Others</b>Can we lock the hero copy by Thursday?</li>
                <li><b>You</b>Yes. Maya has the last draft.</li>
                <li><b>Others</b>I'll set up the redirects before then.</li>
              </ol>
              <div class="summary">
                <p class="col-k">Summary</p>
                <p><span class="chip c-green">Decided</span> Hero copy locked by Thursday</p>
                <p><span class="chip c-violet"><svg class="icon"><use href="#i-user"/></svg>Sam Lee</span> sets up the redirects</p>
                <p class="moment"><span class="ts">02:14</span> Deadline for the hero copy</p>
              </div>
            </div>
          </div>
        </div>
        <div class="ledger ledger-inline">
          <div class="ledger-row"><span>audio</span><span>Recorded, transcribed and summarized on your computer</span></div>
          <div class="ledger-row"><span>leaves the computer</span><span>Nothing</span></div>
        </div>
      </section>

      <!-- Launcher -->
      <section class="story wrap" id="launcher">
        <div class="sec-head"><span class="chip c-amber"><svg class="icon"><use href="#i-inbox"/></svg>Launcher</span><span class="count" data-shortcut="launcher">⌘⌥A</span></div>
        <h2>Catch a thought from any app.</h2>
        <p class="sec-lead">Press <kbd data-shortcut="launcher">⌘⌥A</kbd> wherever you are. Type a thought, save a link, take a screenshot, paste an image or record an audio note. <kbd>Tab</kbd> sends it to the Inbox or to today's note.</p>
        <div class="launch-stage">
          <div class="launcher" id="launcher-demo">
            <label class="l-field">
              <svg class="icon"><use href="#i-search"/></svg>
              <input type="text" maxlength="120" placeholder="Capture or search…" aria-label="Capture a thought" autocomplete="off" spellcheck="false">
              <button type="button" class="l-dest" data-dest aria-label="Destination: Inbox. Press to switch."><svg class="icon"><use href="#i-inbox"/></svg><span>Inbox</span><kbd>tab</kbd></button>
            </label>
            <button type="button" class="l-btn l-wide" data-kind="screenshot"><svg class="icon"><use href="#i-scan"/></svg>Screenshot</button>
            <button type="button" class="l-btn" data-kind="clipboard" aria-label="Paste from the clipboard"><svg class="icon"><use href="#i-clipboard"/></svg></button>
            <button type="button" class="l-btn" data-kind="audio" aria-label="Record an audio note"><svg class="icon"><use href="#i-mic"/></svg></button>
          </div>
          <div class="drops">
            <div class="drop"><p class="drop-k"><svg class="icon t-amber"><use href="#i-inbox"/></svg>Inbox</p><ul data-drop="inbox"><li><svg class="icon"><use href="#i-link"/></svg>example.com/a-calmer-week</li></ul></div>
            <div class="drop"><p class="drop-k"><svg class="icon t-red"><use href="#i-calendar"/></svg>Today</p><ul data-drop="today"><li><svg class="icon"><use href="#i-file"/></svg>Ask Leo about the tiles</li></ul></div>
          </div>
        </div>
        <p class="demo-note">Try it: type a thought and press Enter, or switch the destination.</p>
        <div class="gallery">
          <div class="card"><span class="chip c-blue"><svg class="icon"><use href="#i-mic"/></svg>Dictation</span><h3>Speak, it types</h3>
            <p>Hold <kbd data-shortcut="dictate">⌘⇧D</kbd> and speak. The words are typed at the cursor, cleaned up, with your names spelled right. On macOS it types into other apps too.</p><div class="meta"><span>audio leaves</span><b>never</b></div></div>
          <div class="card"><span class="chip c-slate"><svg class="icon"><use href="#i-search"/></svg>Search</span><h3>Find and open</h3>
            <p>The same bar finds any object and opens it in Annoto.</p><div class="meta"><span>finds</span><b>any object</b></div></div>
          <div class="card"><span class="chip c-amber"><svg class="icon"><use href="#i-inbox"/></svg>Inbox</span><h3>Sort it later</h3>
            <p>Captures wait in the Inbox until you file them.</p><div class="meta"><span>lands in</span><b>Inbox or today</b></div></div>
        </div>
      </section>

      <!-- Models -->
      <section class="story wrap" id="ai">
        <div class="sec-head"><span class="chip c-teal"><svg class="icon"><use href="#i-cpu"/></svg>Models</span><span class="count">open source, offline</span></div>
        <h2>Small open models, each with one job.</h2>
        <p class="sec-lead">Annoto uses light open-source models that run on your computer, each picked for one task. They download once, in the background, and then work offline.</p>
        <div class="ledger">
          <div class="ledger-row"><span>transcription</span><span><b>Parakeet TDT 0.6B v3</b> by NVIDIA. 25 languages, about 670 MB.</span></div>
          <div class="ledger-row"><span>summaries, dictation</span><span><b>Qwen3.5-2B</b> through llama.cpp. About 1.3 GB, running only while it writes.</span></div>
          <div class="ledger-row"><span>the Home</span><span>The AI client you already use, over MCP. Annoto holds no model key.</span></div>
          <div class="ledger-row"><span>telemetry</span><span>None</span></div>
          <div class="ledger-row"><span>account</span><span>None</span></div>
        </div>
      </section>

      <!-- Also -->
      <section class="story wrap" id="also">
        <div class="sec-head"><span class="chip c-slate"><svg class="icon"><use href="#i-grid"/></svg>Collection</span><span class="count">4 objects</span></div>
        <h2>And a place for everything you write.</h2>
        <div class="gallery gallery-4">
          <div class="card"><span class="chip c-orange"><svg class="icon"><use href="#i-box"/></svg>Objects</span><h3>Types and properties</h3>
            <p>Notes have a type, like Book, Person or Project, and the properties that type needs.</p><div class="meta"><span>types</span><b>yours to make</b></div></div>
          <div class="card"><span class="chip c-violet"><svg class="icon"><use href="#i-link"/></svg>Links</span><h3>Both directions</h3>
            <p>Type <kbd>[[</kbd> to link two objects. Each one shows what links back to it.</p><div class="meta"><span>backlinks</span><b>automatic</b></div></div>
          <div class="card"><span class="chip c-teal"><svg class="icon"><use href="#i-grid"/></svg>Collections</span><h3>Saved filters</h3>
            <p>Any set of objects, as a list, a table, a board, an agenda, a timeline or a gallery.</p><div class="meta"><span>shown as</span><b>6 views</b></div></div>
          <div class="card"><span class="chip c-slate"><svg class="icon"><use href="#i-lock"/></svg>Sync</span><h3>Your own server</h3>
            <p>End-to-end encrypted. Use Annoto in a browser and on your phone too.</p><div class="meta"><span>server sees</span><b>ciphertext</b></div></div>
        </div>
      </section>

      <!-- Download -->
      <section class="story wrap" id="download">
        <div class="sec-head"><span class="chip c-blue"><svg class="icon"><use href="#i-download"/></svg>Download</span><span class="count" data-release-version>alpha</span></div>
        <h2>Get Annoto.</h2>
        <p class="sec-lead">Annoto is in alpha. Things move and sometimes break, so keep a backup of what matters. The app updates itself.</p>
        <div class="gallery">
          <div class="card os" data-os="macos"><span class="os-yours">Your system</span><b>macOS</b><p><code>.dmg</code> for Apple silicon and Intel. Meeting recording needs 14.6 or later.</p><a class="btn btn-ghost" href="https://github.com/annoto-app/annoto/releases/latest"><svg class="icon"><use href="#i-download"/></svg>Download</a></div>
          <div class="card os" data-os="windows"><span class="os-yours">Your system</span><b>Windows</b><p><code>.msi</code> or <code>.exe</code> for Windows 10 and 11.</p><a class="btn btn-ghost" href="https://github.com/annoto-app/annoto/releases/latest"><svg class="icon"><use href="#i-download"/></svg>Download</a></div>
          <div class="card os" data-os="linux"><span class="os-yours">Your system</span><b>Linux</b><p><code>.AppImage</code>, <code>.deb</code> or <code>.rpm</code>. Only the AppImage updates itself.</p><a class="btn btn-ghost" href="https://github.com/annoto-app/annoto/releases/latest"><svg class="icon"><use href="#i-download"/></svg>Download</a></div>
        </div>
        <p class="muted downloads-all"><a href="https://github.com/annoto-app/annoto/releases/latest">All downloads and release notes</a></p>
      </section>
    </main>
    <footer>
      <div class="wrap">
        <div class="sec-head"><h2 class="h2-sm">Backlinks</h2><span class="count">5</span></div>
        <div class="backlinks">
          <a class="chip c-slate" href="/docs/"><svg class="icon"><use href="#i-file"/></svg>Docs</a>
          <a class="chip c-slate" href="/docs/self-hosting/"><svg class="icon"><use href="#i-lock"/></svg>Self-hosting</a>
          <a class="chip c-slate" href="https://github.com/annoto-app/annoto"><svg class="icon"><use href="#i-box"/></svg>GitHub</a>
          <a class="chip c-slate" href="https://github.com/annoto-app/annoto/discussions"><svg class="icon"><use href="#i-users"/></svg>Discussions</a>
          <a class="chip c-slate" href="https://github.com/annoto-app/annoto/blob/main/CHANGELOG.md"><svg class="icon"><use href="#i-file"/></svg>Changelog</a>
        </div>
        <p class="small">Annoto · MIT license</p>
      </div>
    </footer>
  </div>
</template>
