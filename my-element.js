/**
 * WRSC 2027 Program Progression Map — Standalone Web Component for Wix
 *
 * Tag name: <wix-default-custom-element></wix-default-custom-element>
 * Optional attributes:
 *   - initial-stage="sea-urchins-1"
 *   - track-filter="all" | "school" | "race" | "clinics" | "hs"
 * Events dispatched:
 *   - stage-change (bubbles: true, composed: true) -> detail: { stageId, stage }
 */

// =========================================================================
// 1. SHARED PROGRAM DATA (from 2027 ReVamp)
// =========================================================================
const SEA_URCHINS_OVERVIEW =
  'Our youngest sailors discover the fun of being on the water. Designed for young children who aren’t quite ready for a full-day sailing program, Sea Urchins introduces sailing through games, hands-on activities, and time on the water. Our three progressive levels offer small-group instruction, helping children build confidence, make friends, and develop a love for sailing at their own pace. Each level can be taken more than once!';

const SUMMER_SCHOOL_OVERVIEW =
  'From beginners to advanced sailors, learning and exploring without the pressure of racing. Through sailing adventures, games, and hands-on instruction, students build skills, confidence, and friendships while enjoying time on the West River. Sailors progress at their own pace, whether they want to sail for fun, improve their skills, or give racing a try.';

const RACE_TEAM_OVERVIEW =
  'Developing racing skills through training and competition. From sailors just discovering competitive sailing to experienced racers looking to take their skills further, the WRSC Junior Race Team provides focused coaching and regattas throughout the Chesapeake Bay and beyond while embracing the Corinthian spirit of sportsmanship, respect, and fair competition.';

const HIGH_SCHOOL_OVERVIEW =
  'Represent your school, sail with teammates, and compete in high school regattas. WRSC hosts welcoming, no-cut teams for students of all experience levels—including South River HS, Southern HS, Crofton HS, Northern HS, local homeschoolers, and new school teams!';

// =========================================================================
// 2. ALL 15 METRO-MAP STAGES
// =========================================================================
const DEFAULT_STAGES = {
  'sea-urchins-1': {
    id: 'sea-urchins-1',
    title: 'sea urchins lvl 1 (4½-6)',
    trackKey: 'school',
    trackLabel: 'Sailing School • Sea Urchins',
    color: '#63B8A7',
    subtitle: 'Ages 4.5–7 years old • For First-Time Sailors',
    programBanner: SEA_URCHINS_OVERVIEW,
    ageGrade: 'Ages 4.5–7 (First-Time Sailors)',
    prereq: 'Experience: None. Families are welcome to stay and watch.',
    description:
      'A fun, playful introduction to sailing! Children become comfortable around boats and the water through games, activities, and simple sailing lessons. Families are welcome to stay and watch.',
    skills: [
      'Comfort around Opti Prams and the water through playful games',
      'Hands-on activities and simple sailing lessons',
      'Small-group instruction building confidence at each child’s pace',
      'Can be repeated as often as desired for fun and friendships'
    ],
    actionButtons: [{ label: 'Program FAQs', modal: 'faqs' }],
    prev: [],
    next: ['sea-urchins-2']
  },
  'sea-urchins-2': {
    id: 'sea-urchins-2',
    title: 'sea urchins lvl 2 (5-7)',
    trackKey: 'school',
    trackLabel: 'Sailing School • Sea Urchins',
    color: '#63B8A7',
    subtitle: 'Ages 5–7 years old • Longer 1-Week Class',
    programBanner: SEA_URCHINS_OVERVIEW,
    ageGrade: 'Ages 5–7 (New & returning sailors ready for a longer class)',
    prereq: 'Experience: Level 1 recommended but not required. Families welcome to stay and watch.',
    description:
      'A fun, playful introduction to sailing for new and returning young sailors ready for a longer weekday class! Children become comfortable around boats and the water through games, activities, and simple sailing lessons.',
    skills: [
      'Longer morning on-water sessions (Mon–Fri, 9:00–11:30 AM)',
      'Games, hands-on activities, and introductory steering/balance',
      'Small-group coaching encouraging friendships and water confidence'
    ],
    actionButtons: [{ label: 'Program FAQs', modal: 'faqs' }],
    prev: ['sea-urchins-1'],
    next: ['sea-urchins-3']
  },
  'sea-urchins-3': {
    id: 'sea-urchins-3',
    title: 'sea urchins lvl 3 (6-8)',
    trackKey: 'school',
    trackLabel: 'Sailing School • Sea Urchins',
    color: '#63B8A7',
    subtitle: 'Ages 6–7 years old (Diagram: 6–8) • Toward Independent Sailing',
    programBanner: SEA_URCHINS_OVERVIEW,
    ageGrade: 'Ages 6–7 (Sailors ready to sail more independently)',
    prereq: 'Experience: Completion of Level 2 required or approval from the Program Director.',
    description:
      'Young sailors take the next step toward independent sailing, building on the skills learned in Level 2. Through games and hands-on activities, they develop boat-handling skills, confidence, and independence while continuing to have fun on the water.',
    skills: [
      'Developing independent Opti Pram boat-handling skills',
      'Building on Level 2 steering, sail awareness, and confidence',
      'Preparing for full-day Summer Sailing School in Optimists'
    ],
    actionButtons: [{ label: 'Program FAQs', modal: 'faqs' }],
    prev: ['sea-urchins-2'],
    next: ['beginner-optis']
  },
  'beginner-optis': {
    id: 'beginner-optis',
    title: 'beginner optis',
    trackKey: 'school',
    trackLabel: 'Summer Sailing School',
    color: '#63B8A7',
    subtitle: 'Ages 8–18 • 2 Weeks | 8:30 AM – 3:30 PM',
    programBanner: SUMMER_SCHOOL_OVERVIEW,
    ageGrade: 'Ages 8–18 (Opti: generally 8–15 & under 110 lbs if new)',
    prereq: 'Beginner to advanced sailors organized by age, size, and experience. No prior experience required.',
    description:
      'Ideal entry point into Summer Sailing School for younger sailors learning to rig, steer, and sail an Optimist dinghy through games, adventures, and hands-on instruction on the West River.',
    skills: [
      'Foundational Opti rigging, water safety, and steering',
      'Sailing adventures and games without racing pressure',
      'Building friendships and comfort on the West River'
    ],
    actionButtons: [
      { label: 'What Boat?', modal: 'whatBoat' },
      { label: 'FAQ', modal: 'faqs' }
    ],
    prev: ['sea-urchins-3'],
    next: ['intermediate-optis']
  },
  'intermediate-optis': {
    id: 'intermediate-optis',
    title: 'intermediate optis',
    trackKey: 'school',
    trackLabel: 'Summer Sailing School',
    color: '#63B8A7',
    subtitle: 'Ages 8–18 • 2 Weeks | 8:30 AM – 3:30 PM • Transfer Gate to Race Team',
    programBanner: SUMMER_SCHOOL_OVERVIEW,
    ageGrade: 'Ages 8–18 (Opti: generally 8–15)',
    prereq:
      'Confident beginner Opti skills. Eligible to transfer (>) into Green Fleet or continue into Advanced Optis / 420s.',
    description:
      'Builds upwind efficiency, sail trim, and independent boat handling in Optimists. Sailors can continue progressing recreationally, join Off-Season Optis, or transfer directly to the Junior Race Team (Green Fleet).',
    skills: [
      'Independent upwind/downwind sailing and consistent tacks/gybes',
      'Sail trim and boat balance in varying West River conditions',
      'Gateway to Green Fleet racing (> Transfer) or Advanced Optis'
    ],
    actionButtons: [
      { label: 'What Boat?', modal: 'whatBoat' },
      { label: 'Transfer to Race Team', modal: 'transferInfo' },
      { label: 'FAQ', modal: 'faqs' }
    ],
    prev: ['beginner-optis'],
    next: ['advanced-optis', 'green-fleet', 'advanced-420s']
  },
  'advanced-optis': {
    id: 'advanced-optis',
    title: 'advanced optis',
    trackKey: 'school',
    trackLabel: 'Summer Sailing School',
    color: '#63B8A7',
    subtitle: 'Ages 8–18 • 2 Weeks | 8:30 AM – 3:30 PM',
    programBanner: SUMMER_SCHOOL_OVERVIEW,
    ageGrade: 'Ages 8–18 (Opti: generally 8–15)',
    prereq: 'Intermediate Opti proficiency and comfortable independent boat handling.',
    description:
      'Challenges experienced recreational Opti sailors with longer West River adventures, seamanship drills, and heavier-air boat control before moving up to C420s or ILCAs.',
    skills: [
      'Advanced Opti boat handling, roll tacks, and breeze control',
      'Seamanship challenges and longer sailing excursions',
      'Smooth progression into doublehanded C420s or singlehanded ILCAs'
    ],
    actionButtons: [
      { label: 'What Boat?', modal: 'whatBoat' },
      { label: 'FAQ', modal: 'faqs' }
    ],
    prev: ['intermediate-optis'],
    next: ['beginner-420s']
  },
  'beginner-420s': {
    id: 'beginner-420s',
    title: 'beginner 420s',
    trackKey: 'school',
    trackLabel: 'Summer Sailing School',
    color: '#63B8A7',
    subtitle: 'Ages 12+ & Over 100 lbs • 2 Weeks | 8:30 AM – 3:30 PM',
    programBanner: SUMMER_SCHOOL_OVERVIEW,
    ageGrade: 'Ages 8–18 (C420: generally 12+ & over 100 lbs; ILCA: 100+ lbs)',
    prereq:
      'Common entry point for older/teen beginners (12+) learning to sail with a partner, or sailors graduating from Optis.',
    description:
      'Introduces doublehanded sailing in Club 420s (with singlehanded ILCA options for sailors 100+ lbs), teaching rigging, skipper/crew teamwork, jib trim, and confident boat handling without racing pressure.',
    skills: [
      'Skipper and crew communication, roles, and jib trim',
      'Doublehanded rigging, launching, and capsize recovery',
      'Confident boat control across all points of sail'
    ],
    actionButtons: [
      { label: 'What Boat?', modal: 'whatBoat' },
      { label: 'FAQ', modal: 'faqs' }
    ],
    prev: ['advanced-optis'],
    next: ['advanced-420s']
  },
  'advanced-420s': {
    id: 'advanced-420s',
    title: 'advanced 420s',
    trackKey: 'school',
    trackLabel: 'Summer Sailing School',
    color: '#63B8A7',
    subtitle: 'Ages 12+ & Over 100 lbs • 2 Weeks | 8:30 AM – 3:30 PM • Race Transfer Gate',
    programBanner: SUMMER_SCHOOL_OVERVIEW,
    ageGrade: 'Ages 8–18 (C420: generally 12+ & over 100 lbs)',
    prereq:
      'Beginner 420 proficiency or strong intermediate Opti transition. Direct transfer (>) available to C420 & ILCA Race Teams.',
    description:
      'Advances doublehanded seamanship, speed, and coordination in Club 420s—preparing teens for spirited recreational sailing, High School Sailing, or transferring directly into the C420 & ILCA Race Teams.',
    skills: [
      'Refined helm/crew synchronization and sail shape controls',
      'Heavy-air handling and spinnaker/trapeze introduction',
      'Direct bridge (>) to C420 & ILCA Race Teams'
    ],
    actionButtons: [
      { label: 'What Boat?', modal: 'whatBoat' },
      { label: 'Transfer to Race Team', modal: 'transferInfo' },
      { label: 'FAQ', modal: 'faqs' }
    ],
    prev: ['beginner-420s', 'intermediate-optis'],
    next: ['c420-ilca-race-teams']
  },
  'green-fleet': {
    id: 'green-fleet',
    title: 'Green Fleet',
    trackKey: 'race',
    trackLabel: 'Junior Race Team',
    color: '#D31B1B',
    subtitle: 'Ages 7–18 • Mon–Fri 8:30 AM–3:30 PM • > Transfer from Intermediate Optis',
    programBanner: RACE_TEAM_OVERVIEW,
    ageGrade: 'Ages 7–18 (Sailors interested in competitive sailing)',
    prereq: 'Experience: Confident sailing and independent boat handling.',
    description:
      'Our welcoming entry fleet on the Junior Race Team! Sailors transitioning from Intermediate Optis learn racecourse basics, starting sequences, rules, and Corinthian sportsmanship at local Chesapeake Bay regattas.',
    skills: [
      'Starting sequences, mark roundings, and racecourse navigation',
      'Corinthian spirit of sportsmanship, respect, and fair competition',
      'Focused coaching and supportive first regatta experiences'
    ],
    actionButtons: [
      { label: 'Race Team Details', modal: 'raceDetails' },
      { label: 'Boats & Equipment', modal: 'boatsEquipment' }
    ],
    prev: ['intermediate-optis'],
    next: ['rwb-fleet', 'fall-spring-optis']
  },
  'rwb-fleet': {
    id: 'rwb-fleet',
    title: 'RWB fleet',
    trackKey: 'race',
    trackLabel: 'Junior Race Team',
    color: '#D31B1B',
    subtitle: 'Ages 7–18 • Red, White & Blue Opti Racing • Mon–Fri 8:30 AM–3:30 PM',
    programBanner: RACE_TEAM_OVERVIEW,
    ageGrade: 'Ages 7–18 (Competitive Opti racers)',
    prereq: 'Experience: Confident sailing, independent boat handling, and Green Fleet racing experience.',
    description:
      'Competitive Red, White, and Blue Opti racing focused on tactical starts, wind shifts, boat speed, and regattas throughout the Chesapeake Bay and beyond.',
    skills: [
      'Advanced starting tactics, lane management, and wind-shift strategy',
      'Boat speed tuning and fleet positioning in larger regattas',
      'Preparation for Chesapeake Bay & select travel regattas'
    ],
    actionButtons: [
      { label: 'Race Team Details', modal: 'raceDetails' },
      { label: 'Boats & Equipment', modal: 'boatsEquipment' }
    ],
    prev: ['green-fleet', 'fall-spring-optis'],
    next: ['c420-ilca-race-teams']
  },
  'c420-ilca-race-teams': {
    id: 'c420-ilca-race-teams',
    title: 'C420 & ILCA Race Teams',
    trackKey: 'race',
    trackLabel: 'Junior Race Team',
    color: '#D31B1B',
    subtitle: 'Ages 7–18 • C420, ILCA & 29er Pathways • Mon–Fri 8:30 AM–3:30 PM',
    programBanner: RACE_TEAM_OVERVIEW,
    ageGrade: 'Ages 7–18 (Competitive doublehanded & singlehanded racers)',
    prereq:
      'Experience: Confident sailing and independent boat handling (from RWB Fleet or > Transfer from Advanced 420s).',
    description:
      'Focused competitive training for doublehanded C420 teams and singlehanded ILCA sailors competing across the Chesapeake Bay regatta circuit and beyond.',
    skills: [
      'Rig tuning, speed testing, and downwind/upwind tactics',
      'Teamwork in C420s (trapeze & spinnaker) or singlehanded ILCA athleticism',
      'Full summer or half-summer Chesapeake Bay regatta campaign'
    ],
    actionButtons: [
      { label: 'Race Team Details', modal: 'raceDetails' },
      { label: 'Boats & Equipment', modal: 'boatsEquipment' }
    ],
    prev: ['advanced-420s', 'rwb-fleet'],
    next: ['29er-clinics']
  },
  'fall-spring-optis': {
    id: 'fall-spring-optis',
    title: 'Fall & Spring Optis',
    trackKey: 'clinics',
    trackLabel: 'Clinics & Off Season',
    color: '#EE9B48',
    subtitle: 'Off Season Optis • Intermediate & Above • Year-Round Opportunities',
    programBanner:
      'Clinics & Year-Round Sailing: Opportunities to keep sailing, improve skills, and explore different boats.',
    ageGrade: 'Youth Opti Sailors (Intermediate & Above)',
    prereq: 'Intermediate Opti level and above (ideal for both Sailing School and Race Team Opti sailors).',
    description:
      'Fall and Spring Opti Sailing for Intermediate and above! Keep sailing beyond summer to sharpen boat handling, improve racing and seamanship skills, and stay active on the West River.',
    skills: [
      'Off-season Opti coaching in crisp fall and spring breezes',
      'Targeted boat-handling, starting, and boat-speed drills',
      'Seamless bridge between summer sessions and RWB / Green Fleet'
    ],
    actionButtons: [{ label: 'Program FAQs', modal: 'faqs' }],
    prev: ['green-fleet', 'intermediate-optis'],
    next: ['rwb-fleet']
  },
  '29er-clinics': {
    id: '29er-clinics',
    title: '29er Clinics',
    trackKey: 'clinics',
    trackLabel: 'Clinics & Off Season',
    color: '#EE9B48',
    subtitle: 'High Performance • 29ers, Melges 15s & More',
    programBanner:
      'Clinics & Year-Round Sailing: Opportunities to keep sailing, improve skills, and explore different boats.',
    ageGrade: 'Experienced Youth & Teen Racers',
    prereq: 'Strong dinghy racing background (recommended progression from C420 & ILCA Race Teams).',
    description:
      'High-performance skiff clinics introducing experienced sailors to fast, athletic boats—including 29ers, Melges 15s, and more—to expand skills beyond traditional summer fleets.',
    skills: [
      'High-speed skiff balance, apparent-wind sailing, and trapeze work',
      'Asymmetric spinnaker sets, gybes, and douses',
      'Exploring modern high-performance classes (29ers, Melges 15s & more)'
    ],
    actionButtons: [
      { label: 'Boats & Equipment', modal: 'boatsEquipment' },
      { label: 'Program FAQs', modal: 'faqs' }
    ],
    prev: ['c420-ilca-race-teams'],
    next: []
  },
  'hs-jumpstart': {
    id: 'hs-jumpstart',
    title: 'HS Jumpstart (8th to 12th)',
    trackKey: 'hs',
    trackLabel: 'High School Sailing',
    color: '#063749',
    subtitle: 'Grades 8th – 12th • Recommended Summer Prep for New HS Racers',
    programBanner: HIGH_SCHOOL_OVERVIEW,
    ageGrade: '8th – 12th Grade (Beginner to Advanced HS Sailors)',
    prereq:
      'Pre-requisites: None. Strongly recommended for students new to racing before joining High School Sailing.',
    description:
      'A welcoming summer jumpstart class designed specifically for 8th through 12th graders who are new to racing and want to build confidence before the fall and spring interscholastic high school seasons.',
    skills: [
      'Core C420 & FJ boat handling, rigging, and teamwork',
      'Introduction to short-course high school racing and rotations',
      'Preparation for no-cut interscholastic teams (and Varsity Winter Sailing Nov–Mar)'
    ],
    actionButtons: [
      { label: 'View HS Season Details', actionStage: 'grades-8-12' },
      { label: 'FAQ', modal: 'faqs' }
    ],
    prev: [],
    next: ['grades-8-12']
  },
  'grades-8-12': {
    id: 'grades-8-12',
    title: 'Grades 8th through 12th',
    trackKey: 'hs',
    trackLabel: 'High School Sailing',
    color: '#063749',
    subtitle: 'Mon, Thu, Fri 3:45–6:45 PM + Weekend Regattas • No-Cut Teams',
    programBanner: HIGH_SCHOOL_OVERVIEW,
    ageGrade: '8th – 12th Grade (Beginner to Advanced HS Sailors)',
    prereq: 'Pre-requisites: None. Recommend Jumpstart Summer Class to those new to racing.',
    description:
      'Sail with your school! WRSC hosts welcoming, no-cut high school sailing teams for South River HS, Southern HS, Crofton HS, Northern HS, local homeschoolers, and new schools looking to compete on an interscholastic level.',
    skills: [
      'Interscholastic fleet & team racing in supplied C420s and FJs',
      'All experience levels welcome—from first-time sailors to experienced racers',
      'Spring 2027, Fall 2027, plus Varsity Winter Sailing (November–March)'
    ],
    actionButtons: [
      { label: 'Jumpstart Class', actionStage: 'hs-jumpstart' },
      { label: 'FAQ', modal: 'faqs' }
    ],
    prev: ['hs-jumpstart'],
    next: []
  }
};

// =========================================================================
// 3. MODAL CONTENT LIBRARY
// =========================================================================
const INFO_MODALS = {
  whatBoat: {
    badge: 'Summer Sailing School • Boat Guide',
    title: 'What Boat Should My Sailor Choose?',
    accent: '#63B8A7',
    html: `
      <p>Instruction in Summer Sailing School is offered in <strong>Optimist (Opti)</strong>, <strong>C420</strong>, and <strong>ILCA (Lasers)</strong> dinghies, with groups organized by age, size, and experience. <strong>All boats are supplied.</strong></p>
      <div class="modal-card">
        <div class="modal-card-title">Optimist (Opti)</div>
        <p class="modal-card-copy">Generally younger sailors (<strong>ages 8–15</strong>) and <strong>under 110 lbs</strong> (if new to sailing).</p>
      </div>
      <div class="modal-card">
        <div class="modal-card-title">Club 420 (C420)</div>
        <p class="modal-card-copy">Generally older sailors (<strong>ages 12+</strong>) learning to sail with a partner and <strong>over 100 lbs</strong>.</p>
      </div>
      <div class="modal-card">
        <div class="modal-card-title">ILCA (Laser)</div>
        <p class="modal-card-copy">Sailors interested in singlehanded sailing and <strong>at least 100 lbs</strong>.</p>
      </div>
      <p class="modal-muted">During registration, choose your Session first—you will then be prompted to choose the boat and skill level.</p>
    `
  },
  transferInfo: {
    badge: 'Progression Pathway',
    title: '> Transfer to Race Team',
    accent: '#D31B1B',
    html: `
      <p>The red <strong>&gt;</strong> connectors on the metro map show the two primary transfer bridges from <strong>Summer Sailing School</strong> to the <strong>Junior Race Team</strong>:</p>
      <ul class="modal-list">
        <li><strong>Intermediate Optis &rarr; Green Fleet:</strong> For Opti sailors demonstrating confident sailing and independent boat handling who are ready to try competitive racing.</li>
        <li><strong>Advanced 420s &rarr; C420 &amp; ILCA Race Teams:</strong> For teen sailors ready to transition into competitive C420 or ILCA racing.</li>
      </ul>
      <p class="modal-muted">Boat ownership is not required—WRSC club charters are available for all race fleets.</p>
    `
  },
  raceDetails: {
    badge: 'Junior Race Team',
    title: 'Race Team Details',
    accent: '#D31B1B',
    html: `
      <p><strong>Training, expectations, and team development:</strong> The WRSC Junior Race Team runs Monday–Friday, 8:30 AM–3:30 PM (hours vary on regatta days) across Session A (1st Half: June 14–July 9), Session B (2nd Half: July 12–August 5), or Session F (Full Summer: June 14–August 5).</p>
      <p>Sailors develop racing skills, confidence, and teamwork while embracing the Corinthian spirit of sportsmanship, respect, and fair competition.</p>
    `
  },
  boatsEquipment: {
    badge: 'Junior Race Team',
    title: 'Boats & Equipment',
    accent: '#D31B1B',
    html: `
      <p><strong>Club-provided equipment and privately owned boats:</strong> Boat ownership is <strong>not required</strong> to join the Junior Race Team.</p>
      <p class="modal-muted">WRSC boats are available at registration. Privately owned boats are also welcome.</p>
    `
  },
  faqs: {
    badge: 'WRSC Junior Fleet',
    title: 'Frequently Asked Questions',
    accent: '#063749',
    html: `
      <div class="modal-card">
        <div class="modal-card-title">Junior Membership</div>
        <p class="modal-card-copy">Junior membership is included with all junior programs and is also available separately. Junior membership alone does not qualify for program discounts.</p>
      </div>
      <div class="modal-card">
        <div class="modal-card-title">Do we need to own a boat?</div>
        <p class="modal-card-copy">No! Boats are supplied in Sea Urchins, Summer Sailing School, and High School Sailing, and WRSC club boats are available for Race Team.</p>
      </div>
      <div class="modal-card">
        <div class="modal-card-title">Can young sailors repeat a Sea Urchins level?</div>
        <p class="modal-card-copy">Yes—each level can be taken more than once, as many young sailors return for the fun, friendships, and extra time on the water.</p>
      </div>
    `
  }
};

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// =========================================================================
// 4. WEB COMPONENT CLASS DEFINITION
// =========================================================================
class MyElement extends HTMLElement {
  static get observedAttributes() {
    return ['initial-stage', 'track-filter'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.activeStageId = 'sea-urchins-1';
    this.activeTrackFilter = 'all';
    this.stages = JSON.parse(JSON.stringify(DEFAULT_STAGES));
    this._rendered = false;
    this._resizeObserver = null;
    this._onKeyDown = (e) => {
      if (e.key === 'Escape') this.closeInfoModal();
    };
  }

  connectedCallback() {
    try {
      if (!this._rendered) {
        this.render();
        this._bindEvents();
        this._rendered = true;
      }

      const attrStage = this.getAttribute('initial-stage');
      if (attrStage && this.stages[attrStage]) {
        this.activeStageId = attrStage;
      }

      const attrFilter = this.getAttribute('track-filter');
      if (attrFilter) {
        this.activeTrackFilter = attrFilter;
      }

      this._populateStageSelect();
      this.setTrackFilter(this.activeTrackFilter);
      this.selectStage(this.activeStageId, false);
      this._setupResizeSync();
      document.addEventListener('keydown', this._onKeyDown);
    } catch (err) {
      console.error('[my-element] Initialization error:', err);
    }
  }

  disconnectedCallback() {
    document.removeEventListener('keydown', this._onKeyDown);
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue || !this._rendered) return;
    if (name === 'initial-stage' && newValue && this.stages[newValue]) {
      this.selectStage(newValue, false);
    } else if (name === 'track-filter' && newValue) {
      this.setTrackFilter(newValue);
    }
  }

  render() {
    if (!this.shadowRoot) return;
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          color: #0f172a;
          background: transparent;
          box-sizing: border-box;
          -webkit-font-smoothing: antialiased;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        :host::-webkit-scrollbar, *::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
        *, *::before, *::after {
          box-sizing: border-box;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .wrap { width: 100%; max-width: 1280px; margin: 0 auto; padding: 12px 12px 24px; overflow: visible; }
        @media (min-width: 640px) { .wrap { padding: 16px 20px 28px; } }

        .toolbar {
          background: rgba(248, 250, 252, 0.94);
          border: 1px solid rgba(226, 232, 240, 0.85);
          border-radius: 16px;
          padding: 10px 14px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 18px;
          overflow: visible;
        }
        .filter-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          overflow: visible;
          max-width: 100%;
        }
        .filter-label {
          font-size: 11px;
          font-weight: 700;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-right: 4px;
          display: none;
        }
        @media (min-width: 640px) { .filter-label { display: inline; } }

        .filter-btn {
          appearance: none;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #334155;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          padding: 7px 12px;
          border-radius: 999px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
          transition: all 0.16s ease;
        }
        .filter-btn.is-active {
          background: #063749;
          border-color: #063749;
          color: #ffffff;
        }
        .dot { width: 10px; height: 10px; border-radius: 999px; display: inline-block; flex-shrink: 0; }

        .grid { display: grid; grid-template-columns: 1fr; gap: 20px; align-items: start; }
        @media (min-width: 960px) { .grid { grid-template-columns: 7fr 5fr; gap: 24px; } }

        .card {
          background: #ffffff;
          border: 1px solid rgba(226, 232, 240, 0.9);
          border-radius: 24px;
          box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
          overflow: clip;
        }
        .map-card { padding: 16px; }
        @media (min-width: 640px) { .map-card { padding: 24px; } }

        .map-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
        .map-kicker { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; }
        .map-hint { font-size: 12px; color: #64748b; display: inline-flex; align-items: center; gap: 8px; }
        .pulse-dot { width: 8px; height: 8px; border-radius: 999px; background: #63B8A7; box-shadow: 0 0 0 4px rgba(99, 184, 167, 0.25); }

        .svg-wrap { width: 100%; overflow: visible; }
        #programSvg { display: block; width: 100%; height: auto; max-width: 680px; margin: 0 auto; user-select: none; }

        .svg-station { cursor: pointer; outline: none; transition: opacity 0.22s ease; }
        .svg-station .station-dot { transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1); transform-box: fill-box; transform-origin: center; }
        .svg-station:hover .station-dot, .svg-station:focus-visible .station-dot { transform: scale(1.18); }
        .svg-station .station-label { transition: fill 0.18s ease, font-weight 0.18s ease; }
        .svg-station:hover .station-label, .svg-station:focus-visible .station-label { fill: #063749; font-weight: 700; }
        .svg-station[data-stage-active="true"] .station-dot { transform: scale(1.22); }
        .svg-station[data-stage-active="true"] .station-label { fill: #063749; font-weight: 800; }
        .active-halo { opacity: 0; transition: opacity 0.22s ease; transform-box: fill-box; transform-origin: center; }
        .svg-station[data-stage-active="true"] .active-halo { opacity: 1; animation: stationPulse 2s ease-in-out infinite; }
        @keyframes stationPulse {
          0%, 100% { transform: scale(1); opacity: 0.45; }
          50% { transform: scale(1.38); opacity: 0.12; }
        }
        .track-el { transition: opacity 0.25s ease; }
        .svg-pill { cursor: pointer; transition: filter 0.18s ease, opacity 0.25s ease; }
        .svg-pill:hover { filter: brightness(0.94); }

        .legend {
          margin-top: 16px; padding-top: 14px; border-top: 1px solid #f1f5f9;
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
          gap: 12px; font-size: 12px; color: #475569;
        }
        .legend-items { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
        .legend-item { display: inline-flex; align-items: center; gap: 6px; }
        .entry-swatch { width: 16px; height: 16px; border-radius: 999px; background: #9B7E84; display: inline-flex; align-items: center; justify-content: center; }
        .entry-swatch > span { width: 9px; height: 9px; border-radius: 999px; background: #fff; border: 2px solid #63B8A7; }
        .clinic-swatch { width: 18px; border-top: 2px dotted #EE9B48; display: inline-block; }
        .guide-link { appearance: none; border: 0; background: none; padding: 0; font-family: inherit; font-size: 12px; font-weight: 700; color: #063749; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }

        .detail-panel { overflow: visible; }
        @media (min-width: 960px) { .detail-panel { position: sticky; top: 16px; } }
        .accent-bar { height: 8px; width: 100%; background: #63B8A7; transition: background-color 0.25s ease; border-radius: 23px 23px 0 0; }
        .detail-body { padding: 20px; }
        @media (min-width: 640px) { .detail-body { padding: 24px; } }
        .detail-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 14px; }
        .track-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 999px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; }
        .track-badge-dot { width: 8px; height: 8px; border-radius: 999px; }
        .stage-select { font-family: inherit; font-size: 12px; font-weight: 600; color: #334155; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 7px 10px; max-width: 215px; }
        .detail-title { margin: 0; font-size: 26px; font-weight: 800; color: #063749; letter-spacing: -0.02em; line-height: 1.2; }
        .detail-subtitle { margin: 6px 0 12px; font-size: 13px; font-weight: 600; color: #64748b; }
        .program-banner { margin-bottom: 14px; padding: 12px 14px; border-radius: 16px; background: rgba(6, 55, 73, 0.04); border: 1px solid rgba(6, 55, 73, 0.1); font-size: 12px; color: #475569; line-height: 1.55; }
        .hidden { display: none !important; }
        .detail-desc { margin: 0 0 18px; font-size: 15px; color: #334155; line-height: 1.6; }
        .spec-box { padding: 14px; border-radius: 16px; background: #f8fafc; border: 1px solid rgba(226, 232, 240, 0.8); margin-bottom: 12px; }
        .spec-kicker { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #94a3b8; margin-bottom: 4px; }
        .spec-val { font-size: 14px; font-weight: 700; color: #0f172a; }
        .prereq-box { padding: 12px 14px; border-radius: 16px; background: #f8fafc; border: 1px solid rgba(226, 232, 240, 0.8); font-size: 12px; color: #334155; margin-bottom: 18px; line-height: 1.5; }
        .section-kicker { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: #94a3b8; margin: 0 0 8px; display: block; }
        .table-wrap { overflow: visible; border: 1px solid rgba(226, 232, 240, 0.85); border-radius: 16px; }
        table { width: 100%; border-collapse: collapse; background: #ffffff; }
        th { padding: 8px 12px; text-align: left; font-size: 11px; font-weight: 700; text-transform: uppercase; color: #64748b; background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
        td { padding: 8px 12px; font-size: 12px; color: #334155; border-bottom: 1px solid #f1f5f9; }
        tr:last-child td { border-bottom: 0; }
        .footnote { font-size: 11px; color: #64748b; margin-top: 8px; line-height: 1.45; }
        .action-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
        .action-btn, .nav-btn { appearance: none; border: 0; background: #f1f5f9; color: #063749; font-family: inherit; font-size: 12px; font-weight: 700; padding: 8px 13px; border-radius: 999px; cursor: pointer; transition: background-color 0.15s ease; }
        .action-btn:hover, .nav-btn:hover { background: #e2e8f0; }
        .skills-list { list-style: none; margin: 0 0 20px; padding: 0; display: grid; gap: 8px; font-size: 14px; color: #334155; }
        .skills-list li { display: flex; align-items: flex-start; gap: 10px; line-height: 1.45; }
        .skill-dot { width: 8px; height: 8px; border-radius: 999px; margin-top: 6px; flex-shrink: 0; }
        .nav-grid { border-top: 1px solid #f1f5f9; padding-top: 18px; display: grid; grid-template-columns: 1fr; gap: 14px; }
        @media (min-width: 640px) { .nav-grid { grid-template-columns: 1fr 1fr; } }
        .nav-pills { display: flex; flex-wrap: wrap; gap: 6px; }
        .muted-none { font-size: 12px; color: #94a3b8; font-style: italic; }

        .modal-backdrop { position: fixed; inset: 0; z-index: 9999; background: rgba(15, 23, 42, 0.52); display: flex; align-items: center; justify-content: center; padding: 16px; overflow: hidden; }
        .modal-card-shell { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 24px; max-width: 520px; width: 100%; overflow: clip; box-shadow: 0 24px 60px rgba(15, 23, 42, 0.25); }
        .modal-accent { height: 8px; width: 100%; background: #063749; }
        .modal-content { padding: 24px; }
        .modal-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
        .modal-title { margin: 2px 0 0; font-size: 20px; font-weight: 800; color: #063749; }
        .modal-close { appearance: none; border: 0; width: 32px; height: 32px; border-radius: 999px; background: #f1f5f9; color: #475569; font-size: 18px; font-weight: 700; cursor: pointer; }
        .modal-body { font-size: 14px; color: #475569; line-height: 1.55; display: grid; gap: 10px; }
        .modal-body p { margin: 0; }
        .modal-card { padding: 12px 14px; border-radius: 14px; background: #f8fafc; border: 1px solid #e2e8f0; }
        .modal-card-title { font-weight: 700; color: #063749; font-size: 13px; }
        .modal-card-copy { font-size: 12px; margin-top: 4px !important; }
        .modal-list { margin: 0; padding-left: 20px; display: grid; gap: 6px; }
        .modal-muted { font-size: 12px; color: #64748b; }
        .modal-actions { margin-top: 20px; display: flex; justify-content: flex-end; }
        .modal-primary { appearance: none; border: 0; background: #063749; color: #ffffff; font-family: inherit; font-size: 12px; font-weight: 700; padding: 9px 18px; border-radius: 999px; cursor: pointer; }
      </style>

      <div class="wrap" id="componentRoot">
        <div class="toolbar">
          <div class="filter-group" id="trackFilterGroup">
            <span class="filter-label">Tracks:</span>
            <button type="button" class="filter-btn is-active" data-filter="all">All</button>
            <button type="button" class="filter-btn" data-filter="school"><span class="dot" style="background:#63B8A7"></span>Sailing School</button>
            <button type="button" class="filter-btn" data-filter="race"><span class="dot" style="background:#D31B1B"></span>Racing</button>
            <button type="button" class="filter-btn" data-filter="clinics"><span class="dot" style="background:#EE9B48"></span>Clinics &amp; Off Season</button>
            <button type="button" class="filter-btn" data-filter="hs"><span class="dot" style="background:#063749"></span>High School</button>
          </div>
        </div>

        <div class="grid">
          <section class="card map-card">
            <div class="map-header">
              <span class="map-kicker">Find Your Path &bull; 2027 Program Map</span>
              <span class="map-hint"><span class="pulse-dot"></span>Click any station or track pill</span>
            </div>

            <div class="svg-wrap">
              <svg id="programSvg" viewBox="0 0 780 970" role="img" aria-label="WRSC 2027 Summer Program Progression Diagram">
                <g class="track-el track-school" data-track="school">
                  <line x1="330" y1="68" x2="330" y2="615" stroke="#63B8A7" stroke-width="6.5" stroke-linecap="round" />
                  <line x1="330" y1="615" x2="354" y2="705" stroke="#63B8A7" stroke-width="6.5" stroke-linecap="round" />
                  <polyline points="330,415 354,492 354,705" fill="none" stroke="#63B8A7" stroke-width="5.5" stroke-dasharray="2.5 3.5" stroke-linejoin="round" />
                </g>
                <g class="track-el track-race" data-track="race">
                  <line x1="425" y1="286" x2="425" y2="415" stroke="#D31B1B" stroke-width="6" stroke-dasharray="2.5 3.2" />
                  <line x1="425" y1="415" x2="425" y2="705" stroke="#D31B1B" stroke-width="6.5" stroke-linecap="round" />
                </g>
                <g class="track-el track-school track-race" data-track="school race">
                  <line x1="330" y1="415" x2="425" y2="415" stroke="#D31B1B" stroke-width="6" />
                  <rect x="366" y="403" width="22" height="24" rx="5" fill="#ffffff" />
                  <text x="377" y="421" text-anchor="middle" font-size="20" font-weight="900" fill="#D31B1B">&gt;</text>
                  <line x1="354" y1="705" x2="425" y2="705" stroke="#D31B1B" stroke-width="6" />
                  <rect x="379" y="693" width="21" height="24" rx="5" fill="#ffffff" />
                  <text x="389.5" y="711" text-anchor="middle" font-size="20" font-weight="900" fill="#D31B1B">&gt;</text>
                </g>
                <g class="track-el track-clinics" data-track="clinics">
                  <line x1="436" y1="336" x2="436" y2="752" stroke="#EE9B48" stroke-width="5.5" stroke-dasharray="2.5 3.2" />
                </g>
                <g class="track-el track-hs" data-track="hs">
                  <line x1="78" y1="818" x2="78" y2="918" stroke="#063749" stroke-width="6.5" stroke-linecap="round" />
                </g>

                <g class="track-el track-race svg-pill" data-track="race" data-modal="transferInfo" role="button" tabindex="0">
                  <text x="422" y="156" font-size="20" font-weight="800" fill="#D31B1B">&gt; Transfer to Race Team</text>
                  <text x="441" y="176" font-size="12" font-weight="600" fill="#94a3b8">Click for transfer &amp; eligibility info</text>
                </g>
                <g class="svg-pill track-el track-school" data-track="school" data-stage="sea-urchins-1" role="button" tabindex="0">
                  <rect x="108" y="34" width="228" height="44" rx="22" fill="#63B8A7" />
                  <text x="222" y="63" text-anchor="middle" font-size="22" font-weight="800" letter-spacing="0.5" fill="#ffffff">SAILING SCHOOL</text>
                </g>
                <g class="svg-pill track-el track-race" data-track="race" data-stage="green-fleet" role="button" tabindex="0">
                  <rect x="421" y="246" width="256" height="42" rx="21" fill="#D31B1B" />
                  <text x="549" y="274" text-anchor="middle" font-size="21" font-weight="800" letter-spacing="0.5" fill="#ffffff">RACING PROGRAM</text>
                </g>
                <g class="svg-pill track-el track-clinics" data-track="clinics" data-stage="fall-spring-optis" role="button" tabindex="0">
                  <rect x="431" y="295" width="302" height="42" rx="21" fill="#EE9B48" />
                  <text x="582" y="323" text-anchor="middle" font-size="21" font-weight="800" letter-spacing="0.4" fill="#ffffff">CLINICS &amp; OFF SEASON</text>
                </g>
                <g class="svg-pill track-el track-hs" data-track="hs" data-stage="grades-8-12" role="button" tabindex="0">
                  <rect x="74" y="898" width="306" height="44" rx="22" fill="#063749" />
                  <text x="227" y="927" text-anchor="middle" font-size="21" font-weight="800" letter-spacing="0.5" fill="#ffffff">HIGH SCHOOL SAILING</text>
                </g>

                <g class="svg-station track-el track-school" data-stage="sea-urchins-1" data-track="school" tabindex="0" role="button">
                  <rect x="46" y="94" width="310" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="330" cy="115" r="22" fill="#63B8A7" />
                  <g class="station-dot"><circle cx="330" cy="115" r="16" fill="#9B7E84" /><circle cx="330" cy="115" r="10.5" fill="#ffffff" stroke="#63B8A7" stroke-width="5.5" /></g>
                  <text class="station-label" x="304" y="122" text-anchor="end" font-size="22" font-weight="500" fill="#1e293b">sea urchins lvl 1 (4&#189;-6)</text>
                </g>
                <g class="svg-station track-el track-school" data-stage="sea-urchins-2" data-track="school" tabindex="0" role="button">
                  <rect x="70" y="169" width="286" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="330" cy="190" r="20" fill="#63B8A7" />
                  <g class="station-dot"><circle cx="330" cy="190" r="10.5" fill="#ffffff" stroke="#63B8A7" stroke-width="5.5" /></g>
                  <text class="station-label" x="304" y="197" text-anchor="end" font-size="22" font-weight="500" fill="#1e293b">sea urchins lvl 2 (5-7)</text>
                </g>
                <g class="svg-station track-el track-school" data-stage="sea-urchins-3" data-track="school" tabindex="0" role="button">
                  <rect x="70" y="244" width="286" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="330" cy="265" r="20" fill="#63B8A7" />
                  <g class="station-dot"><circle cx="330" cy="265" r="10.5" fill="#ffffff" stroke="#63B8A7" stroke-width="5.5" /></g>
                  <text class="station-label" x="304" y="272" text-anchor="end" font-size="22" font-weight="500" fill="#1e293b">sea urchins lvl 3 (6-8)</text>
                </g>
                <g class="svg-station track-el track-school" data-stage="beginner-optis" data-track="school" tabindex="0" role="button">
                  <rect x="120" y="319" width="236" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="330" cy="340" r="22" fill="#63B8A7" />
                  <g class="station-dot"><circle cx="330" cy="340" r="16" fill="#9B7E84" /><circle cx="330" cy="340" r="10.5" fill="#ffffff" stroke="#63B8A7" stroke-width="5.5" /></g>
                  <text class="station-label" x="304" y="347" text-anchor="end" font-size="22" font-weight="500" fill="#1e293b">beginner optis</text>
                </g>
                <g class="svg-station track-el track-school" data-stage="intermediate-optis" data-track="school" tabindex="0" role="button">
                  <rect x="100" y="394" width="254" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="330" cy="415" r="20" fill="#63B8A7" />
                  <g class="station-dot"><circle cx="330" cy="415" r="10.5" fill="#ffffff" stroke="#63B8A7" stroke-width="5.5" /></g>
                  <text class="station-label" x="304" y="422" text-anchor="end" font-size="22" font-weight="500" fill="#1e293b">intermediate optis</text>
                </g>
                <g class="svg-station track-el track-school" data-stage="advanced-optis" data-track="school" tabindex="0" role="button">
                  <rect x="120" y="469" width="234" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="330" cy="490" r="20" fill="#63B8A7" />
                  <g class="station-dot"><circle cx="330" cy="490" r="10.5" fill="#ffffff" stroke="#63B8A7" stroke-width="5.5" /></g>
                  <text class="station-label" x="304" y="497" text-anchor="end" font-size="22" font-weight="500" fill="#1e293b">advanced optis</text>
                </g>
                <g class="svg-station track-el track-school" data-stage="beginner-420s" data-track="school" tabindex="0" role="button">
                  <rect x="120" y="594" width="236" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="330" cy="615" r="22" fill="#63B8A7" />
                  <g class="station-dot"><circle cx="330" cy="615" r="16" fill="#9B7E84" /><circle cx="330" cy="615" r="10.5" fill="#ffffff" stroke="#63B8A7" stroke-width="5.5" /></g>
                  <text class="station-label" x="304" y="622" text-anchor="end" font-size="22" font-weight="500" fill="#1e293b">beginner 420s</text>
                </g>
                <g class="svg-station track-el track-school" data-stage="advanced-420s" data-track="school" tabindex="0" role="button">
                  <rect x="135" y="684" width="236" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="354" cy="705" r="20" fill="#63B8A7" />
                  <g class="station-dot"><circle cx="354" cy="705" r="10.5" fill="#ffffff" stroke="#63B8A7" stroke-width="5.5" /></g>
                  <text class="station-label" x="330" y="712" text-anchor="end" font-size="22" font-weight="500" fill="#1e293b">advanced 420s</text>
                </g>
                <g class="svg-station track-el track-race" data-stage="green-fleet" data-track="race" tabindex="0" role="button">
                  <rect x="405" y="394" width="230" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="425" cy="415" r="20" fill="#D31B1B" />
                  <g class="station-dot"><circle cx="425" cy="415" r="10.5" fill="#ffffff" stroke="#D31B1B" stroke-width="5.5" /></g>
                  <text class="station-label" x="454" y="423" text-anchor="start" font-size="22" font-weight="500" fill="#1e293b">Green Fleet</text>
                </g>
                <g class="svg-station track-el track-clinics" data-stage="fall-spring-optis" data-track="clinics" tabindex="0" role="button">
                  <rect x="415" y="443" width="285" height="40" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="436" cy="463" r="19" fill="#EE9B48" />
                  <g class="station-dot"><circle cx="436" cy="463" r="10" fill="#ffffff" stroke="#EE9B48" stroke-width="5.5" /></g>
                  <text class="station-label" x="458" y="471" text-anchor="start" font-size="22" font-weight="500" fill="#1e293b">Fall &amp; Spring Optis</text>
                </g>
                <g class="svg-station track-el track-race" data-stage="rwb-fleet" data-track="race" tabindex="0" role="button">
                  <rect x="405" y="494" width="230" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="425" cy="515" r="20" fill="#D31B1B" />
                  <g class="station-dot"><circle cx="425" cy="515" r="10.5" fill="#ffffff" stroke="#D31B1B" stroke-width="5.5" /></g>
                  <text class="station-label" x="454" y="523" text-anchor="start" font-size="22" font-weight="500" fill="#1e293b">RWB fleet</text>
                </g>
                <g class="svg-station track-el track-race" data-stage="c420-ilca-race-teams" data-track="race" tabindex="0" role="button">
                  <rect x="405" y="684" width="355" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="425" cy="705" r="20" fill="#D31B1B" />
                  <g class="station-dot"><circle cx="425" cy="705" r="10.5" fill="#ffffff" stroke="#D31B1B" stroke-width="5.5" /></g>
                  <text class="station-label" x="454" y="713" text-anchor="start" font-size="22" font-weight="500" fill="#1e293b">C420 &amp; ILCA Race Teams</text>
                </g>
                <g class="svg-station track-el track-clinics" data-stage="29er-clinics" data-track="clinics" tabindex="0" role="button">
                  <rect x="415" y="732" width="235" height="40" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="436" cy="752" r="19" fill="#EE9B48" />
                  <g class="station-dot"><circle cx="436" cy="752" r="10" fill="#ffffff" stroke="#EE9B48" stroke-width="5.5" /></g>
                  <text class="station-label" x="458" y="760" text-anchor="start" font-size="22" font-weight="500" fill="#1e293b">29er Clinics</text>
                </g>
                <g class="svg-station track-el track-hs" data-stage="hs-jumpstart" data-track="hs" tabindex="0" role="button">
                  <rect x="52" y="796" width="375" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="78" cy="818" r="22" fill="#063749" />
                  <g class="station-dot"><circle cx="78" cy="818" r="16" fill="#9B7E84" /><circle cx="78" cy="818" r="10.5" fill="#ffffff" stroke="#063749" stroke-width="5.5" /></g>
                  <text class="station-label" x="106" y="826" text-anchor="start" font-size="22" font-weight="500" fill="#1e293b">HS Jumpstart (8th to 12th)</text>
                </g>
                <g class="svg-station track-el track-hs" data-stage="grades-8-12" data-track="hs" tabindex="0" role="button">
                  <rect x="52" y="848" width="375" height="42" rx="10" fill="transparent" />
                  <circle class="active-halo" cx="78" cy="869" r="22" fill="#063749" />
                  <g class="station-dot"><circle cx="78" cy="869" r="16" fill="#9B7E84" /><circle cx="78" cy="869" r="10.5" fill="#ffffff" stroke="#063749" stroke-width="5.5" /></g>
                  <text class="station-label" x="106" y="877" text-anchor="start" font-size="22" font-weight="500" fill="#1e293b">Grades 8th through 12th</text>
                </g>
              </svg>
            </div>

            <div class="legend">
              <div class="legend-items">
                <span class="legend-item"><span class="entry-swatch"><span></span></span>Common Entry Point</span>
                <span class="legend-item"><strong style="color:#D31B1B">&gt;</strong>Transfer to Race Team</span>
                <span class="legend-item"><span class="clinic-swatch"></span>Off-Season / Clinic Line</span>
              </div>
              <button type="button" class="guide-link" data-modal="whatBoat">Not sure what boat? Open Boat Guide &rarr;</button>
            </div>
          </section>

          <aside class="card detail-panel" id="detailPanel">
            <div class="accent-bar" id="detailAccentBar"></div>
            <div class="detail-body">
              <div class="detail-top">
                <span class="track-badge" id="detailTrackBadge">
                  <span class="track-badge-dot" id="detailTrackDot"></span>
                  <span id="detailTrackText">Sailing School</span>
                </span>
                <select class="stage-select" id="stageSelect" aria-label="Select a program stage"></select>
              </div>

              <h2 class="detail-title" id="detailTitle"></h2>
              <p class="detail-subtitle" id="detailSubtitle"></p>
              <div class="program-banner hidden" id="detailProgramBanner"></div>
              <p class="detail-desc" id="detailDescription"></p>

              <div class="spec-box">
                <div class="spec-kicker">Ages &amp; Who It&rsquo;s For</div>
                <div class="spec-val" id="detailAgeGrade"></div>
              </div>

              <div id="detailMetaExtra"></div>

              <div class="action-row hidden" id="detailActionButtons"></div>

              <div style="margin-bottom:20px">
                <h3 class="section-kicker">Key Skills &amp; Program Highlights</h3>
                <ul class="skills-list" id="detailSkills"></ul>
              </div>

              <div class="nav-grid">
                <div>
                  <span class="section-kicker">&larr; Previous Stage</span>
                  <div class="nav-pills" id="prevStageButtons"></div>
                </div>
                <div>
                  <span class="section-kicker">Next Stage &rarr;</span>
                  <div class="nav-pills" id="nextStageButtons"></div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div class="modal-backdrop hidden" id="infoModalBackdrop">
        <div class="modal-card-shell">
          <div class="modal-accent" id="infoModalAccent"></div>
          <div class="modal-content">
            <div class="modal-top">
              <div>
                <span class="section-kicker" id="infoModalBadge">Program Info</span>
                <h3 class="modal-title" id="infoModalTitle"></h3>
              </div>
              <button type="button" class="modal-close" id="infoModalClose" aria-label="Close modal">&times;</button>
            </div>
            <div class="modal-body" id="infoModalBody"></div>
            <div class="modal-actions">
              <button type="button" class="modal-primary" id="infoModalOk">Close</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  _bindEvents() {
    const root = this.shadowRoot;
    if (!root) return;

    root.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setTrackFilter(btn.getAttribute('data-filter') || 'all');
      });
    });

    root.querySelectorAll('[data-stage]').forEach((el) => {
      const handler = () => {
        const stageId = el.getAttribute('data-stage');
        if (stageId) this.selectStage(stageId, true);
      };
      el.addEventListener('click', handler);
      el.addEventListener('keydown', (e) => {
        const key = e.key;
        if (key === 'Enter' || key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });

    root.querySelectorAll('[data-modal]').forEach((el) => {
      const handler = () => {
        const modalKey = el.getAttribute('data-modal');
        if (modalKey) this.openInfoModal(modalKey);
      };
      el.addEventListener('click', handler);
      el.addEventListener('keydown', (e) => {
        const key = e.key;
        if (key === 'Enter' || key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });

    const select = root.getElementById('stageSelect');
    if (select) {
      select.addEventListener('change', () => this.selectStage(select.value, false));
    }

    const backdrop = root.getElementById('infoModalBackdrop');
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) this.closeInfoModal();
      });
    }

    const closeBtn = root.getElementById('infoModalClose');
    if (closeBtn) closeBtn.addEventListener('click', () => this.closeInfoModal());

    const okBtn = root.getElementById('infoModalOk');
    if (okBtn) okBtn.addEventListener('click', () => this.closeInfoModal());
  }

  _populateStageSelect() {
    const root = this.shadowRoot;
    if (!root) return;
    const select = root.getElementById('stageSelect');
    if (!select) return;
    select.innerHTML = Object.values(this.stages)
      .map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.title)}</option>`)
      .join('');
    select.value = this.activeStageId;
  }

  setTrackFilter(filter) {
    const root = this.shadowRoot;
    if (!root) return;
    this.activeTrackFilter = filter || 'all';
    root.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-filter') === this.activeTrackFilter);
    });
    root.querySelectorAll('.track-el').forEach((el) => {
      const tracks = (el.getAttribute('data-track') || '').split(/\s+/);
      const matches = this.activeTrackFilter === 'all' || tracks.includes(this.activeTrackFilter);
      el.setAttribute('opacity', matches ? '1' : '0.16');
    });
  }

  _renderNavButtons(containerId, ids) {
    const root = this.shadowRoot;
    if (!root) return;
    const container = root.getElementById(containerId);
    if (!container) return;
    if (!ids || ids.length === 0) {
      container.innerHTML = '<span class="muted-none">None</span>';
      return;
    }
    container.innerHTML = ids
      .map((id) => {
        const target = this.stages[id];
        if (!target) return '';
        return `<button type="button" class="nav-btn" data-nav-id="${escapeHtml(id)}">${escapeHtml(target.title)}</button>`;
      })
      .join('');
    container.querySelectorAll('[data-nav-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const navId = btn.getAttribute('data-nav-id');
        if (navId) this.selectStage(navId, false);
      });
    });
  }

  selectStage(stageId, scrollPanelOnMobile = false) {
    const root = this.shadowRoot;
    if (!root) return;
    const stage = this.stages[stageId] || this.stages['sea-urchins-1'];
    if (!stage) return;
    this.activeStageId = stage.id;

    root.querySelectorAll('.svg-station').forEach((node) => {
      node.setAttribute('data-stage-active', node.getAttribute('data-stage') === stage.id ? 'true' : 'false');
    });

    const select = root.getElementById('stageSelect');
    if (select) select.value = stage.id;

    const color = stage.color || '#63B8A7';
    const accentBar = root.getElementById('detailAccentBar');
    if (accentBar) accentBar.style.backgroundColor = color;

    const badge = root.getElementById('detailTrackBadge');
    if (badge) {
      badge.style.backgroundColor = `${color}22`;
      badge.style.color = color === '#EE9B48' ? '#9A5B13' : color;
    }
    const trackDot = root.getElementById('detailTrackDot');
    if (trackDot) trackDot.style.backgroundColor = color;
    const trackText = root.getElementById('detailTrackText');
    if (trackText) trackText.textContent = stage.trackLabel || 'Program';

    const titleEl = root.getElementById('detailTitle');
    if (titleEl) titleEl.textContent = stage.title || '';
    const subtitleEl = root.getElementById('detailSubtitle');
    if (subtitleEl) subtitleEl.textContent = stage.subtitle || '';

    const banner = root.getElementById('detailProgramBanner');
    if (banner) {
      banner.textContent = stage.programBanner || '';
      banner.classList.toggle('hidden', !stage.programBanner);
    }

    const descEl = root.getElementById('detailDescription');
    if (descEl) descEl.textContent = stage.description || '';
    const ageEl = root.getElementById('detailAgeGrade');
    if (ageEl) ageEl.textContent = stage.ageGrade || '';

    const metaExtra = root.getElementById('detailMetaExtra');
    if (metaExtra) {
      metaExtra.innerHTML = stage.prereq
        ? `<div class="prereq-box"><strong>Prerequisites:</strong> ${escapeHtml(stage.prereq)}</div>`
        : '';
    }

    const actionRow = root.getElementById('detailActionButtons');
    if (actionRow) {
      const buttons = Array.isArray(stage.actionButtons) ? stage.actionButtons : [];
      if (buttons.length === 0) {
        actionRow.innerHTML = '';
        actionRow.classList.add('hidden');
      } else {
        actionRow.classList.remove('hidden');
        actionRow.innerHTML = buttons
          .map((btn) => {
            if (btn.modal) {
              return `<button type="button" class="action-btn" data-action-modal="${escapeHtml(btn.modal)}">${escapeHtml(btn.label)}</button>`;
            }
            if (btn.actionStage) {
              return `<button type="button" class="action-btn" data-action-stage="${escapeHtml(btn.actionStage)}">${escapeHtml(btn.label)}</button>`;
            }
            return '';
          })
          .join('');

        actionRow.querySelectorAll('[data-action-modal]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const modalKey = btn.getAttribute('data-action-modal');
            if (modalKey) this.openInfoModal(modalKey);
          });
        });

        actionRow.querySelectorAll('[data-action-stage]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const targetStage = btn.getAttribute('data-action-stage');
            if (targetStage) this.selectStage(targetStage, false);
          });
        });
      }
    }

    const skillsEl = root.getElementById('detailSkills');
    if (skillsEl) {
      skillsEl.innerHTML = (stage.skills || [])
        .map(
          (s) =>
            `<li><span class="skill-dot" style="background:${escapeHtml(color)}"></span><span>${escapeHtml(s)}</span></li>`
        )
        .join('');
    }

    this._renderNavButtons('prevStageButtons', stage.prev);
    this._renderNavButtons('nextStageButtons', stage.next);

    if (scrollPanelOnMobile && document.documentElement.clientWidth < 960) {
      const panel = root.getElementById('detailPanel');
      if (panel && typeof panel.scrollIntoView === 'function') {
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    this.dispatchEvent(
      new CustomEvent('stage-change', {
        detail: { stageId: stage.id, stage },
        bubbles: true,
        composed: true
      })
    );

    this._postHeightToWix();
  }

  openInfoModal(key) {
    const root = this.shadowRoot;
    if (!root) return;
    const info = INFO_MODALS[key];
    if (!info) return;
    const accent = root.getElementById('infoModalAccent');
    if (accent) accent.style.backgroundColor = info.accent || '#063749';
    const badge = root.getElementById('infoModalBadge');
    if (badge) badge.textContent = info.badge || 'Program Info';
    const title = root.getElementById('infoModalTitle');
    if (title) title.textContent = info.title || '';
    const body = root.getElementById('infoModalBody');
    if (body) body.innerHTML = info.html || '';
    const backdrop = root.getElementById('infoModalBackdrop');
    if (backdrop) backdrop.classList.remove('hidden');
  }

  closeInfoModal() {
    const root = this.shadowRoot;
    if (!root) return;
    const backdrop = root.getElementById('infoModalBackdrop');
    if (backdrop) backdrop.classList.add('hidden');
  }

  _postHeightToWix() {
    if (window.parent === window) return;
    const root = this.shadowRoot?.getElementById('componentRoot');
    const height = Math.ceil(root ? root.getBoundingClientRect().height + 24 : document.body.scrollHeight);
    window.parent.postMessage({ type: 'wrsc-embed-resize', height }, '*');
  }

  _setupResizeSync() {
    if (typeof ResizeObserver !== 'undefined' && !this._resizeObserver) {
      const root = this.shadowRoot?.getElementById('componentRoot');
      if (root) {
        this._resizeObserver = new ResizeObserver(() => {
          window.requestAnimationFrame(() => this._postHeightToWix());
        });
        this._resizeObserver.observe(root);
      }
    }
    window.requestAnimationFrame(() => this._postHeightToWix());
  }
}

if (!customElements.get('wix-default-custom-element')) {
  customElements.define('wix-default-custom-element', MyElement);
}
