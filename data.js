// University majors used for filtering (NYU Shanghai majors referenced in the source).
const MAJORS = [
  "Computer Science",
  "Data Science",
  "Electrical and Systems Engineering",
  "Interactive Media Arts",
  "Interactive Media and Business",
  "Economics",
  "Mathematics",
  "Physics",
  "Business and Finance",
];

// Meaningful category tags used for filtering. Each tag is attached to at least one event below.
const TAGS = [
  "Hackathon",
  "Competition",
  "Conference / Expo",
  "AI",
  "Data Science",
  "Math Modeling",
  "Hardware",
  "Software",
  "Creative / Media",
  "Social Impact",
  "Entrepreneurship",
];

// The three main interfaces. Every event belongs to exactly one category.
const CATEGORIES = ["Competitions", "Conferences", "Other Events"];

// Delivery formats used by the format filter.
const FORMATS = ["Online", "Hybrid", "In person"];

// Competition and event records. "category" places the event in one of the three
// interfaces; "majors" lists majors that may be interested; "tags" are category tags.
const COMPETITIONS = [
  {
    id: "zhihu-hackathon-s3",
    title: "Zhihu Hackathon S3: Greater Bay Area AI Hackathon",
    type: "AI Hackathon",
    format: "Hybrid",
    location: "Build online · Final in Shenzhen",
    category: "Other Events",
    tags: ["Hackathon", "AI", "Software", "Entrepreneurship"],
    overview:
      "Young developers enter solo or in teams of up to five. Build a working AI product for knowledge discovery, interactive companions, or international markets.",
    keyDates: [
      "Registration closes: Dec 4, 2026, 23:59",
      "Hackathon: Dec 5, 10:00 – Dec 7, 10:00",
      "Submit online: Dec 19",
      "Final: Shenzhen",
    ],
    recognition:
      "Zhihu lists a ¥120,000 prize pool. Standout projects may be considered for incubation.",
    moreInfo: ["Event website", "Schedule and entry"],
    majors: ["Data Science", "Computer Science", "Interactive Media and Business"],
  },
  {
    id: "ugreen-ai-nas-hackathon",
    title: "UGREEN AI NAS Hackathon",
    type: "AI App Development",
    format: "Online",
    location: "Remote (finalists test on real hardware)",
    category: "Other Events",
    tags: ["Hackathon", "AI", "Hardware"],
    overview:
      "Enter solo or as a team to build a Skill for an AI NAS. No device purchase is needed. Finalists can test remotely on real hardware.",
    keyDates: [
      "Register from: Dec 7, 2026",
      "Register & submit by: Jan 9, 2027",
      "Results after",
    ],
    recognition:
      "Organized by UGREEN in partnership with Seagate. ¥34,000 cash prize pool and hands-on hardware testing.",
    moreInfo: ["Event website"],
    majors: ["Computer Science", "Electrical and Systems Engineering", "Data Science"],
  },
  {
    id: "ieee-mcsoc-2026",
    title: "IEEE MCSoC 2026",
    type: "Chip Design Conference",
    format: "Hybrid",
    location: "Online or Shanghai Jiao Tong University",
    category: "Conferences",
    tags: ["Conference / Expo", "Hardware", "AI"],
    overview:
      "Attend online or at Shanghai Jiao Tong University. Topics include multicore systems-on-chip, chiplets, and embedded AI.",
    keyDates: ["Conference: Dec 14–17, 2026", "Registration: open"],
    recognition:
      "The 19th IEEE symposium features academic and industry keynotes and networking for chip and embedded systems specialists.",
    moreInfo: ["Conference and registration"],
    majors: ["Electrical and Systems Engineering", "Computer Science"],
  },
  {
    id: "qwen-aigc-track",
    title: "Qwen AI Creation Contest: AIGC Track",
    type: "AI Video Creation",
    format: "Online",
    location: "Online",
    category: "Competitions",
    tags: ["AI", "Creative / Media", "Competition"],
    overview:
      "Make a 30-second to 5-minute video with at least 70% Qwen-generated content. Post it with the required hashtags and submit the link. Open to students and other creators.",
    keyDates: ["Submit by: Dec 24–26, 2026", "Results after"],
    recognition:
      "The published rules summary reports a ¥185,000 cash prize pool for this track.",
    moreInfo: ["Official entry", "Published rules summary"],
    majors: ["Interactive Media Arts", "Interactive Media and Business", "Computer Science"],
  },
  {
    id: "ai-for-good-fall",
    title: "2026 AI For Good Hackathon: Fall Edition",
    type: "AI for Social Good",
    format: "In person",
    location: "Minhang, Shanghai",
    category: "Other Events",
    tags: ["Hackathon", "AI", "Social Impact"],
    overview:
      "Build AI prototypes for elder care, accessibility, or the environment. Suited to participants in tech, product, design, and social impact.",
    keyDates: [
      "Registration deadline: unconfirmed (Dec 12 or Dec 15, 08:00)",
      "Event: Dec 18–20, 2026",
      "Location: Minhang, Shanghai",
    ],
    recognition:
      "Organized by NPI. Public listings report a top team prize of ¥10,000 and opportunities for project follow-up.",
    moreInfo: ["Organizer's program", "Entry form (WeChat)", "Event listing"],
    majors: ["Data Science", "Computer Science", "Interactive Media and Business"],
  },
  {
    id: "lanqiao-cup-18th",
    title: "18th Lanqiao Cup National Collegiate Software and IT Competition",
    type: "Programming, Electronics & AI",
    format: "In person",
    location: "Provincial rounds",
    category: "Competitions",
    tags: ["Competition", "Software", "Hardware", "AI"],
    overview:
      "University students compete in software, electronics, AI, HarmonyOS app development, or digital technology innovation.",
    keyDates: [
      "Main tech tracks registration closes: Apr 2027",
      "Provincial rounds: Apr 26, 14:00",
      "Digital Technology Innovation: register & submit",
    ],
    recognition:
      "National collegiate competition with provincial and national awards. A chance to demonstrate algorithmic, engineering, or app development skills.",
    moreInfo: ["Competition website", "Registration notice"],
    majors: ["Computer Science", "Electrical and Systems Engineering", "Data Science"],
  },
  {
    id: "data-elements-4th",
    title: "4th Collegiate Data Elements Skills Competition",
    type: "Data Analysis & Applications",
    format: "Hybrid",
    location: "Regional; finals at Zhengzhou University",
    category: "Competitions",
    tags: ["Competition", "Data Science"],
    overview:
      "University teams tackle problems set by companies or government agencies and submit their data processing, analysis, and application work.",
    keyDates: [
      "Listed date: Dec 31, 2026",
      "Register by: Apr 15, 2027",
      "Regional judging complete",
    ],
    recognition:
      "Organized by the National Data Engineering Teaching Alliance, with finals hosted by Zhengzhou University. Free entry, with regional and national judging.",
    moreInfo: ["Event and entry", "Organizer's notice"],
    majors: ["Data Science", "Computer Science", "Economics"],
  },
  {
    id: "software-innovation-20th",
    title: "20th National Collegiate Software Innovation Competition",
    type: "AI Software Innovation",
    format: "Hybrid",
    location: "National final (live presentations)",
    category: "Competitions",
    tags: ["Competition", "Software", "AI"],
    overview:
      "Undergraduate and graduate teams build working software for AI-assisted learning, mobile devices, imaging, or health.",
    keyDates: [
      "Register & submit by: Jan 15, 2027, 18:00",
      "National final: May 22–23",
    ],
    recognition:
      "Organized by the Alliance of Demonstration Software Schools. Free entry, with regional selection and live presentations at the national final.",
    moreInfo: ["University notice", "Competition website"],
    majors: ["Computer Science", "Data Science", "Interactive Media Arts"],
  },
  {
    id: "immc-greater-china-winter",
    title: "IMMC: Greater China Winter Round",
    type: "Secondary School Math Modeling",
    format: "Online",
    location: "Online",
    category: "Competitions",
    tags: ["Competition", "Math Modeling"],
    overview:
      "Separate junior and senior secondary divisions. A teacher registers each team. Students submit a modeling paper on a set or self-chosen problem.",
    keyDates: [
      "Register by: Jan 28, 2027",
      "Winter round: Jan 28, 20:00 – Feb 1, 20:00",
      "Greater China international round: Mar 3–8",
    ],
    recognition:
      "Qualifying teams can advance and may present in Hong Kong. The entry guide lists a US$100 team fee.",
    moreInfo: ["Organizer's notice", "Entry guide"],
    majors: ["Mathematics", "Data Science"],
    note: "Topic relevance; secondary-school divisions.",
  },
  {
    id: "comap-mcm-icm-2027",
    title: "COMAP MCM/ICM 2027",
    type: "International Math Modeling",
    format: "Online",
    location: "Online",
    category: "Competitions",
    tags: ["Competition", "Math Modeling", "Data Science"],
    overview:
      "Teams of up to three from the same school are eligible at undergraduate level or below. An adviser registers the team, which submits its paper online.",
    keyDates: [
      "Register by: Jan 29, 2027, 04:00",
      "Contest: Jan 29, 06:00 – Feb 2, 09:00",
      "Final upload due: Feb 2, 10:00",
    ],
    recognition:
      "COMAP's international team contest develops modeling, data analysis, and research writing skills. US$100 per team.",
    moreInfo: ["Official rules"],
    majors: ["Mathematics", "Data Science", "Economics", "Computer Science"],
  },
  {
    id: "technovation-2026-2027",
    title: "Technovation Challenge 2026–2027",
    type: "Youth Tech Entrepreneurship",
    format: "Online",
    location: "Online",
    category: "Competitions",
    tags: ["Entrepreneurship", "AI", "Software", "Social Impact"],
    overview:
      "Participants aged 8–18 work in teams to build an app or AI prototype for a community problem. Girls and Mixed tracks are available.",
    keyDates: [
      "Register by: Mar 12, 2027, 07:59",
      "Submit by: May 6, 08:00",
    ],
    recognition:
      "Free global program with awards in both tracks. Teams gain product development and presentation experience.",
    moreInfo: ["Official registration", "Official timeline"],
    majors: ["Computer Science", "Interactive Media Arts", "Interactive Media and Business"],
    note: "Topic relevance; ages 8–18.",
  },
  {
    id: "semicon-china-2027",
    title: "SEMICON China 2027",
    type: "Semiconductor Trade Show",
    format: "In person",
    location: "Shanghai New International Expo Centre",
    category: "Conferences",
    tags: ["Conference / Expo", "Hardware"],
    overview:
      "Explore semiconductor manufacturing equipment, materials, and supply chain exhibitors at the Shanghai New International Expo Centre.",
    keyDates: [
      "Exhibition: Mar 24–26, 2027",
      "Visitor preregistration scheduled to open Dec 2026",
    ],
    recognition:
      "Organized by SEMI and the China Electronics Chamber of Commerce. Meet suppliers and learn about chip manufacturing technologies.",
    moreInfo: ["Exhibition overview", "Visitor registration"],
    majors: ["Electrical and Systems Engineering", "Physics", "Business and Finance"],
  },
  {
    id: "idcs-2027",
    title: "International Data Center Summit (IDCS) 2027",
    type: "Industry Summit",
    format: "In person",
    location: "Shanghai, China",
    category: "Conferences",
    tags: ["Conference / Expo", "Hardware", "AI"],
    overview:
      "Data-center and intelligent-computing infrastructure summit in Shanghai, focused on intelligent computing foundations, green innovation, and global connectivity.",
    keyDates: ["Summit: Jan 20–21, 2027", "Location: Shanghai"],
    recognition:
      "Industry summit for data-center and computing-infrastructure professionals and researchers.",
    moreInfo: ["Event announcement"],
    majors: ["Electrical and Systems Engineering", "Computer Science", "Data Science"],
  },
  {
    id: "horizon-ai-2027",
    title: "Horizon AI Hackathon 2027",
    type: "AI Hackathon",
    format: "In person",
    location: "Lakeside Expo Center, University of Miami",
    category: "Other Events",
    tags: ["Hackathon", "AI", "Social Impact"],
    overview:
      "Two-day innovation marathon where students ideate, design, and build AI-powered solutions with meaningful societal impact.",
    keyDates: ["Hackathon: Feb 6–7, 2027"],
    recognition:
      "Hosted with the University of Miami College of Engineering and Business School; encourages interdisciplinary teamwork.",
    moreInfo: ["Event page"],
    majors: ["Computer Science", "Data Science", "Interactive Media and Business"],
  },
  {
    id: "sprint-ise-2027",
    title: "The SPRINT @ ISE 2027",
    type: "AI Innovation Sprint",
    format: "In person",
    location: "ISE 2027, Barcelona",
    category: "Other Events",
    tags: ["Hackathon", "AI", "Creative / Media"],
    overview:
      "A four-hour, hands-on hackathon-style innovation experience using AI tools to turn ideas into prototypes and workflows for real 'Catalyst Challenges'. No developer or AI expertise needed.",
    keyDates: ["Sprint: Feb 2, 2027"],
    recognition:
      "Part of ISE (Integrated Systems Europe) 2027; open to people from diverse backgrounds.",
    moreInfo: ["Event page"],
    majors: ["Computer Science", "Data Science", "Interactive Media Arts", "Interactive Media and Business"],
  },
  {
    id: "icpc-europe-2027",
    title: "ICPC Europe Championship 2027",
    type: "Programming Competition",
    format: "In person",
    location: "Eindhoven University of Technology",
    category: "Competitions",
    tags: ["Competition", "Software"],
    overview:
      "Collegiate programming championship: teams of three solve a demanding set of algorithmic problems over five hours, with the top teams advancing to the ICPC World Finals.",
    keyDates: ["Championship: Feb 12–14, 2027"],
    recognition:
      "One of the oldest and largest collegiate programming contests; advancing teams reach the World Finals.",
    moreInfo: ["Official site"],
    majors: ["Computer Science", "Mathematics"],
  },
  {
    id: "usc-bigdata-health-2027",
    title: "USC Big Data Health Science Student Case Competition 2027",
    type: "Data Science Case Competition",
    format: "Online",
    location: "Virtual",
    category: "Competitions",
    tags: ["Competition", "Data Science"],
    overview:
      "Graduate and senior undergraduate teams analyze big healthcare datasets, building models and communicating results.",
    keyDates: ["Held virtually ahead of the February conference"],
    recognition:
      "Hands-on experience in analytics, teamwork, communication, and model building.",
    moreInfo: ["Competition page"],
    majors: ["Data Science", "Computer Science"],
  },
  {
    id: "aaai-27",
    title: "AAAI-27: 41st AAAI Conference on Artificial Intelligence",
    type: "AI Conference",
    format: "In person",
    location: "Montréal, Canada",
    category: "Conferences",
    tags: ["Conference / Expo", "AI"],
    overview:
      "The premier annual conference on artificial intelligence, featuring technical papers, workshops, and a special track on AI Alignment.",
    keyDates: ["Conference: Feb 16–23, 2027", "Location: Montréal, Canada"],
    recognition:
      "Flagship AI conference sponsored by the Association for the Advancement of Artificial Intelligence.",
    moreInfo: ["Conference program"],
    url: "https://aaai.org/conference/aaai/aaai-27/",
    majors: ["Computer Science", "Data Science"],
  },
  {
    id: "cvpr-2027",
    title: "IEEE/CVF CVPR 2027",
    type: "Computer Vision Conference",
    format: "In person",
    location: "Seattle, Washington, USA",
    category: "Conferences",
    tags: ["Conference / Expo", "AI", "Software"],
    overview:
      "The premier annual conference on computer vision and pattern recognition, including the main conference and co-located workshops and short courses.",
    keyDates: ["Conference: June 20–25, 2027", "Location: Seattle, USA"],
    recognition:
      "High quality and low cost; an exceptional value for students, academics, and industry researchers.",
    moreInfo: ["Call for submissions"],
    url: "https://computer.org/conferences/cfp-ieee-cvpr-2027",
    majors: ["Computer Science", "Data Science"],
  },
  {
    id: "jcsds-2027",
    title: "5th Joint Conference on Statistics and Data Science (JCSDS 2027)",
    type: "Statistics & Data Science Conference",
    format: "In person",
    location: "Ordos, Inner Mongolia, China",
    category: "Conferences",
    tags: ["Conference / Expo", "Data Science"],
    overview:
      "Academic conference on statistics and data science, covering AI and machine learning, data science, and big data analysis.",
    keyDates: ["Conference: July 10–12, 2027", "Registration: July 9, 2027"],
    recognition:
      "Jointly organized by the Chinese Association for Applied Statistics and partners.",
    moreInfo: ["Conference site"],
    url: "https://jcsds2027.scimeeting.cn/",
    majors: ["Data Science", "Mathematics", "Economics"],
  },
  {
    id: "hlf-2027",
    title: "14th Heidelberg Laureate Forum (HLF 2027)",
    type: "Math & Computer Science Forum",
    format: "In person",
    location: "Heidelberg, Germany",
    category: "Conferences",
    tags: ["Conference / Expo"],
    overview:
      "A week-long forum where 200 selected early-career scientists in mathematics and computer science interact with laureates of the Abel Prize, Fields Medal, Turing Award, and ACM Prize in Computing.",
    keyDates: ["Forum: Sept 12–17, 2027", "Location: Heidelberg, Germany"],
    recognition: "Selected participants spend a week with world-renowned laureates.",
    moreInfo: ["Programme"],
    url: "https://www.heidelberg-laureate-forum.org/",
    majors: ["Mathematics", "Computer Science"],
  },
  {
    id: "iecon-2027",
    title: "IECON 2027 (IEEE Industrial Electronics Society)",
    type: "Industrial Electronics Conference",
    format: "In person",
    location: "Shanghai, China",
    category: "Conferences",
    tags: ["Conference / Expo", "Hardware", "AI"],
    overview:
      "The 53rd annual conference of the IEEE Industrial Electronics Society, covering power electronics, smart grids, electrification, AI, industrial informatics, and advanced control systems.",
    keyDates: ["Conference: Oct 14–17, 2027", "Location: Shanghai, China"],
    recognition: "Flagship annual conference of IEEE IES.",
    moreInfo: ["Call for papers", "Conference site"],
    url: "https://www.iecon2027.org/",
    majors: ["Electrical and Systems Engineering", "Computer Science", "Physics"],
  },
  {
    id: "tdli-inpac-winter-school-2027",
    title: "Joint TDLI & INPAC Winter School in Particle Physics 2027",
    type: "Academic Winter School",
    format: "In person",
    location: "Shanghai Jiao Tong University & TDLI (Zhangjiang), Shanghai",
    category: "Conferences",
    tags: ["Conference / Expo"],
    overview:
      "Winter school covering the Standard Model and beyond, dark matter, neutrino physics, quantum field theory, the early universe, and lattice QCD.",
    keyDates: [
      "Winter school: Jan 20–24, 2027",
      "SJTU Minhang Campus & TDLI (Zhangjiang), Shanghai",
    ],
    recognition:
      "Joint program of the Tsung-Dao Lee Institute (TDLI) and INPAC at Shanghai Jiao Tong University.",
    moreInfo: ["Event page"],
    url: "https://indico-tdli.sjtu.edu.cn/event/5438/",
    majors: ["Physics", "Mathematics"],
  },
  {
    id: "auto-overseas-localization-seminar-2027",
    title: "Auto Overseas Localization Seminar · Europe Station",
    type: "Business Seminar",
    format: "In person",
    location: "Shanghai World Financial Center, Shanghai",
    category: "Conferences",
    tags: ["Conference / Expo", "Entrepreneurship"],
    overview:
      "Seminar on Chinese auto companies' overseas localization — from 'going out' to 'going in' — focused on the European market.",
    keyDates: ["Seminar: Jan 25, 2027, 14:00–18:00", "Shanghai World Financial Center"],
    recognition: "Free entry; on-site seating is limited.",
    moreInfo: ["Invitation"],
    url: "https://finance.sina.cn/2026-11-20/detail-inizmfez0167463.d.html",
    majors: ["Business and Finance", "Economics", "Interactive Media and Business"],
  },
  {
    id: "tedx-wukang-road-2027",
    title: "TEDxWukang Rd",
    type: "TEDx Event",
    format: "In person",
    location: "Shanghai, China",
    category: "Conferences",
    tags: ["Conference / Expo", "Creative / Media"],
    overview:
      "Independently organized TEDx event in Shanghai that brings the community together to share ideas worth spreading.",
    keyDates: ["Event: Jan 30, 2027", "Shanghai, China"],
    recognition: "Open to the public.",
    moreInfo: ["Event page"],
    url: "https://www.ted.com/tedx/events/67472",
    majors: ["Interactive Media and Business", "Interactive Media Arts", "Business and Finance"],
  },
  {
    id: "answer-show-2027",
    title: "2027 Answer Show (Observer Network Annual Forum)",
    type: "Annual Forum",
    format: "In person",
    location: "Shanghai, China",
    category: "Conferences",
    tags: ["Conference / Expo", "Creative / Media"],
    overview:
      "Observer Network's annual public forum, held in late January 2027 in Shanghai under the theme 'Anchor' — confidence and persistence amid change.",
    keyDates: ["Forum: late January 2027", "Shanghai, China"],
    recognition:
      "Annual brand forum reaching tens of millions online; attended by envoys from multiple countries.",
    moreInfo: ["Announcement"],
    url: "https://k.sina.cn/article_1887344341_707e96d504001zdfa.html",
    majors: ["Interactive Media and Business", "Business and Finance", "Economics"],
  },
  {
    id: "tedx-fuxing-park-play-2027",
    title: "TEDxFuxing Park Play",
    type: "TEDx Event",
    format: "In person",
    location: "Shanghai, China",
    category: "Conferences",
    tags: ["Conference / Expo", "Creative / Media"],
    overview:
      "Independently organized TEDxPlay event in Shanghai that brings the community together to share ideas worth spreading.",
    keyDates: ["Event: Feb 6, 2027", "Shanghai, China"],
    recognition: "Open to the public.",
    moreInfo: ["Event page"],
    url: "https://www.ted.com/tedx/events/69937",
    majors: ["Interactive Media and Business", "Interactive Media Arts"],
  },
];
