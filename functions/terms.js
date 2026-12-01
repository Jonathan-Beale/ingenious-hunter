// functions/terms.js — public Terms of Service at /terms. Rendered in the site shell via the
// shared page() helper (same header/footer as the rest of the site). No auth, no data, no banner.
// Keep in sync with /privacy and with the actual product behaviour.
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
</style>`;

const BODY = `<article class="legal">
<div class="lnav"><a class="on" href="/terms">Terms of Service</a><span>·</span><a href="/privacy">Privacy Policy</a></div>
<h1>Terms of Service</h1>
<p class="eff">Effective date: December 1, 2026</p>

<p>Welcome to Ingenious Hunter. These Terms of Service ("Terms") govern your use of the Ingenious Hunter website at ingenioushunter.gg, the Ingenious Hunter desktop application (the "App"), and related features including community tournaments (together, the "Service"). The Service is operated by Jonathan Beale, an individual based in Florida, United States ("Ingenious Hunter," "we," "us"). By using the Service, you agree to these Terms. If you don't agree, please don't use the Service.</p>

<h2>1. What Ingenious Hunter is</h2>
<p>Ingenious Hunter provides League of Legends analytics — champion build, item, and rune statistics ranked by Win Probability — an in-game overlay that surfaces this analysis while you play, and community tournaments. The analytics are informational.</p>

<h2>2. Riot Games</h2>
<p>Ingenious Hunter isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.</p>
<p>Your use of League of Legends and Riot's services remains governed by Riot's own Terms of Service, and you're responsible for using the Service in a way that complies with them. Any App features that interact with the League client (for example, accepting a match or importing a rune page) are optional, are enabled and configured by you, and are used at your discretion.</p>

<h2>3. Using the Service</h2>
<p>You agree to:</p>
<ul>
  <li>Use the Service for lawful purposes.</li>
  <li>Keep a valid League of Legends account and follow Riot's rules while using it.</li>
  <li>Not misuse the Service — no attempting to break, overload, scrape at scale, reverse engineer (except where the law allows), or gain unauthorized access to any part of it.</li>
  <li>Not use the Service to cheat, exploit, or gain any unfair advantage prohibited by Riot.</li>
</ul>
<p>We may change, suspend, or discontinue any part of the Service at any time.</p>

<h2>4. Premium features</h2>
<p>Some features may require a premium license. If and when paid features are offered, the price and any purchase terms will be shown to you before you buy, and this section will be updated accordingly.</p>

<h2>5. Tournaments</h2>
<p>We run community tournaments. Each event's specific rules — eligibility, entry requirements, format, schedule, check-in, conduct, and any prizes — are described on that tournament's page or announced for that event. By entering, you agree to that event's rules and to fair, good-faith play. We may disqualify entrants for cheating, abuse, or rule violations, and we may change or cancel an event when necessary. Registration information you submit is handled as described in the Privacy Policy.</p>

<h2>6. Your content and conduct</h2>
<p>If you submit information (for example, tournament registration or a waitlist email), you confirm it's accurate and that you're allowed to share it. Don't submit anything unlawful or that infringes someone else's rights.</p>

<h2>7. Disclaimers</h2>
<p>The Service is provided "as is" and "as available," without warranties of any kind, express or implied. Ingenious Hunter's analytics are statistical estimates for informational purposes; we don't guarantee their accuracy, completeness, or any particular outcome in your games. We don't warrant that the Service will be uninterrupted or error-free.</p>

<h2>8. Limitation of liability</h2>
<p>To the fullest extent permitted by law, Ingenious Hunter and its operator won't be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of data, profits, or account standing, arising from your use of the Service. Our total liability for any claim relating to the Service won't exceed the greater of the amount you paid us in the twelve months before the claim or US $50.</p>

<h2>9. Indemnification</h2>
<p>You agree to hold Ingenious Hunter harmless from claims arising out of your misuse of the Service or your violation of these Terms or of Riot's terms.</p>

<h2>10. Changes to these Terms</h2>
<p>We may update these Terms. When we do, we'll change the effective date above, and significant changes will be reflected on this page. Continuing to use the Service after a change means you accept the updated Terms.</p>

<h2>11. Governing law</h2>
<p>These Terms are governed by the laws of the State of Florida, United States, without regard to its conflict-of-laws rules. Any dispute will be brought in the state or federal courts located in Florida, and you consent to their jurisdiction.</p>

<h2>12. Contact</h2>
<p>Questions about these Terms: contact@ingenioushunter.gg</p>
</article>`;

export async function onRequestGet() {
  return page('Terms of Service · Ingenious Hunter', BODY, {
    description: 'Terms of Service for Ingenious Hunter (ingenioushunter.gg).',
    head: CSS,
    cache: 'public, max-age=3600',
  });
}
