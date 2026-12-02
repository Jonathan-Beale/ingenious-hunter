// functions/privacy.js — public Privacy Policy at /privacy. Rendered in the site shell via the
// shared page() helper. No auth, no data, no banner. Every claim here is verified against the
// actual code: _middleware.js (visit analytics), t.js (telemetry), waitlist.js, the D1 schema
// (migrations/), and the backend Riot-API harvester. Keep in sync with the product.
import { page } from './tournaments/_lib/http.js';

const CSS = `<style>
.legal{max-width:720px;margin:0 auto}
.legal h1{font-size:clamp(1.7rem,5vw,2.2rem);font-weight:800;letter-spacing:-.02em;margin:.1rem 0 .3rem;line-height:1.15}
.legal .eff{color:var(--muted);font-size:.85rem;margin:0 0 1.2rem}
.legal h2{font-size:1.18rem;font-weight:700;margin:1.9rem 0 .4rem}
.legal h3{font-size:1rem;font-weight:700;margin:1.1rem 0 .2rem}
.legal p{margin:.6rem 0;color:#e6e8ec}
.legal ul{margin:.5rem 0;padding-left:1.2rem}
.legal li{margin:.4rem 0;color:#e6e8ec}
.legal .lnav{display:flex;gap:.7rem;align-items:center;font-size:.85rem;font-weight:700;margin:.2rem 0 1.5rem}
.legal .lnav a{color:var(--muted)}.legal .lnav a.on{color:var(--red)}.legal .lnav span{color:var(--line)}
.legal .tldr{background:var(--panel);border:1px solid var(--line);border-left:3px solid var(--red);border-radius:10px;padding:.8rem 1.1rem;margin:1rem 0 1.4rem}
.legal .tldr p{margin:.1rem 0}
</style>`;

const BODY = `<article class="legal">
<div class="lnav"><a href="/terms">Terms of Service</a><span>·</span><a class="on" href="/privacy">Privacy Policy</a></div>
<h1>Privacy Policy</h1>
<p class="eff">Effective date: December 1, 2026</p>

<p>This Privacy Policy explains what information Ingenious Hunter collects, how we use it, and your choices. Ingenious Hunter is operated by Jonathan Beale, an individual based in Florida, United States. We've designed the Service to collect as little personal information as possible.</p>

<div class="tldr">
  <p><strong>The short version</strong></p>
  <ul>
    <li>No advertising cookies or third-party ad trackers.</li>
    <li>Website analytics are cookieless and don't store your IP address.</li>
    <li>The desktop app reads your League data on your device to power the overlay — it isn't sent to us.</li>
    <li>The app's usage telemetry carries no personal data, is pseudonymous (a persistent install identifier), and can be turned off.</li>
    <li>We collect public League match data from the Riot API to build aggregate statistics; it isn't tied to your real-world identity.</li>
    <li>We don't sell your personal information.</li>
  </ul>
</div>

<h2>1. Website</h2>
<p>When you visit ingenioushunter.gg, our edge server records anonymized, aggregate visit information to understand traffic: the page path, the referring site and any campaign (UTM) tags, a coarse country (from Cloudflare), your browser's user-agent string, and a timestamp. We do not store your IP address, we don't set cookies, and there's no per-visitor identifier or client-side tracking script.</p>

<h2>2. League match data (for analytics)</h2>
<p>Our statistics are built from real ranked games. Through the Riot Games API, we collect public match data — match details and timelines — across many games. This data is keyed to in-game identifiers (match IDs and Riot's encrypted player IDs, "PUUIDs"); it is not linked to your real-world identity, and we use and publish it only in aggregate, never as a per-player profile tied to you. If you play ranked League of Legends, matches you appear in may be part of this dataset. Your use of Riot's services is subject to Riot's own privacy notice.</p>

<h2>3. Tournament registration</h2>
<p>If you register for a tournament, you do so through a Google Form, and Google's handling of that form is governed by Google's privacy policy. The information you provide is imported into our database (hosted on Cloudflare D1) so we can run the event — build divisions and brackets, contact team captains via one-time links, and publish results. We store your display name, Riot ID, Discord handle, and rank; your email is stored only as a one-way hash (we don't keep the raw email address). We keep this information for as long as needed to run the event and maintain a record of results.</p>

<h2>4. Waitlist</h2>
<p>If you join the beta waitlist, we store the email address you provide (this is the one place we keep a real email address) and use it only to send you a beta invite or updates about Ingenious Hunter. You can ask us to remove it at any time.</p>

<h2>5. The desktop app</h2>
<ul>
  <li><strong>Your game data stays on your device.</strong> The app reads your League of Legends data — through Riot's League Client (LCU) API, the Live Client Data API, and the Riot Games API — to show builds, win-probability analysis, and match insights while you play. This data is processed locally on your computer and is not transmitted to us.</li>
  <li><strong>Screen and audio recording stays on your device.</strong> If you use the clip or Studio features, screen and audio capture are processed and stored locally; they are not uploaded to us.</li>
  <li><strong>Usage telemetry (optional).</strong> To understand how the app is used and to fix problems, the app can send usage events: a random installation identifier that persists across launches (a pseudonymous id, not linked to your identity, that lets us group events from the same installation), a per-launch session id, the event name, a timestamp, the app version, and a coarse country (we drop the IP). These events contain no personal information, no account details, and no Riot identifiers. Telemetry is on by default, is disclosed to you on first run, and you can turn it off at any time in Settings.</li>
  <li><strong>Client features you control.</strong> Optional features such as auto-accepting a match, locking in a champion, or importing a rune page act on your own League client at your configuration; no personal data leaves your device for these.</li>
</ul>

<h2>6. Who we share data with</h2>
<p>We use a small number of providers to run the Service, and share only what's needed:</p>
<ul>
  <li><strong>Cloudflare</strong> — website hosting, storage, database, and access control (United States).</li>
  <li><strong>Google</strong> — tournament registration forms.</li>
  <li><strong>Discord</strong> — our community server and event announcements.</li>
  <li><strong>Riot Games</strong> — the source of League of Legends data; your use of Riot's services is subject to Riot's own privacy notice.</li>
</ul>
<p>We do not sell your personal information, and we don't use third-party advertising networks.</p>

<h2>7. Data retention</h2>
<p>We keep information only as long as needed for the purposes described above. Website visit analytics and app usage telemetry are retained for up to 12 months and then automatically deleted; tournament registration data is kept to run the event and maintain a record of results; your waitlist email is kept until you ask us to remove it. You can ask us to delete personal information you've provided at any time (see "Your rights"), and we'll honor the request.</p>

<h2>8. Your rights</h2>
<p>Wherever you live, you can email us to ask what personal information we hold about you, to correct it, or to have it deleted, and we'll respond within a reasonable time.</p>
<h3>EEA / UK (GDPR)</h3>
<p>You have the right to access, rectify, erase, restrict, or object to processing, and to data portability. Our legal basis is our legitimate interest in operating and improving the Service, and your consent where you provide information directly (such as registration or the waitlist). You may lodge a complaint with your local data-protection authority.</p>
<h3>California (CCPA / CPRA)</h3>
<p>You have the right to know, delete, and correct personal information, and not to be discriminated against for exercising these rights. We don't sell or "share" personal information as those terms are defined.</p>

<h2>9. Children</h2>
<p>The Service is not directed to children under 13 (or under 16 in the EEA), and we don't knowingly collect their personal information. League of Legends itself requires players to meet Riot's minimum age. If you believe a child has provided us information, contact us and we'll remove it.</p>

<h2>10. Security</h2>
<p>We use reputable providers and reasonable safeguards (including encryption in transit and access controls on administrative tools). No method of transmission or storage is completely secure, so we can't guarantee absolute security.</p>

<h2>11. International visitors</h2>
<p>We operate from the United States, and our providers process data in the United States. If you use the Service from outside the US, you understand your information will be processed there.</p>

<h2>12. Changes</h2>
<p>We may update this Policy. We'll change the effective date above and reflect significant changes on this page.</p>

<h2>13. Contact</h2>
<p>Privacy questions or requests: privacy@ingenioushunter.gg</p>
</article>`;

export async function onRequestGet() {
  return page('Privacy Policy · Ingenious Hunter', BODY, {
    description: 'Privacy Policy for Ingenious Hunter (ingenioushunter.gg).',
    head: CSS,
    cache: 'public, max-age=3600',
  });
}
