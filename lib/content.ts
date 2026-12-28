// සයිට් එකේ හැම වචනයක්ම මෙතන. Edit the words here; each text is [English, Sinhala].
export type T = [string, string];

export const WHATSAPP = '94769814419';
export const PHONE = '076 981 4419';
export const EMAIL = 'contact.jdsolution@gmail.com';

export const TEXT = {
  title: ['From the camera to the customer.', 'කැමරාවේ සිට ගනුදෙනුකරු දක්වාම.'] as T,
  lead: ["Sri Lanka’s Premier Agency for Teachers and Businesses", 'ගුරුවරුන්ට සහ ව්‍යාපාරවලට ශ්‍රී ලංකාවේ ප්‍රමුඛතම ඒජන්සිය'] as T,
  start: ['Start a project', 'පටන් ගමු'] as T,
  need: ['I need this', 'මේක ඕන'] as T,
  added: ['✓ Added', '✓ එකතු කළා'] as T,
  pages: ['Pages we run', 'අපි බලාගන්න පිටු'] as T,
  work: ['Our work', 'අපේ වැඩ'] as T,
  reviews: ['What clients say', 'ගනුදෙනුකරුවන් කියන දේ'] as T,
  packTitle: ['Want to know our packages?', 'අපේ packages දැනගන්න ඕනද?'] as T,
  packText: ['Send us a message. We’ll share the packages and prices that fit you.', 'මැසේජ් එකක් දාන්න. ඔබට ගැළපෙන packages සහ මිල අපි එවන්නම්.'] as T,
  packBtn: ['Message us for packages', 'Packages අහන්න'] as T,
  how: ['How it works', 'වැඩේ වෙන විදිහ'] as T,
  faq: ['Good to know', 'දැනගන්න'] as T,
  contact: ['Let’s make something', 'අපි එකට හදමු'] as T,
  name: ['Your name', 'ඔබේ නම'] as T,
  phone: ['Phone number', 'දුරකථන අංකය'] as T,
  email: ['Email', 'ඊමේල්'] as T,
  message: ['What do you need?', 'ඔබට ඕන මොනවද?'] as T,
  wa: ['Send on WhatsApp', 'WhatsApp කරන්න'] as T,
  mail: ['Send by email', 'ඊමේල් කරන්න'] as T,
  sending: ['Sending…', 'යවනවා…'] as T,
  sent: ['Sent! We’ll get back to you soon.', 'යැව්වා! අපි ඉක්මනින් සම්බන්ධ වෙන්නම්.'] as T,
  failed: ['That didn’t send. Please use WhatsApp or call us.', 'යවන්න බැරි වුණා. WhatsApp කරන්න, නැත්නම් call එකක් දෙන්න.'] as T,
  missing: ['Please add your name, and a phone number or email.', 'ඔබේ නමයි, දුරකථන අංකයක් හෝ ඊමේල් එකකුයි දාන්න.'] as T,
};

// colour = background, dark = true when the text on it is navy. The order matches the 3D objects.
// glow = the spotlight behind the object in dark mode (default: colour).
export const SERVICES: { name: T; line: T; colour: string; dark: boolean; glow?: string }[] = [
  { name: ['Photoshoots', 'ඡායාරූප'], line: ['Photos that look like you at your best.', 'ඔබව හොඳටම පේන ඡායාරූප.'], colour: '#0068f5', dark: false },
  { name: ['Video editing', 'වීඩියෝ සංස්කරණය'], line: ['Lessons, reels and promos people finish watching.', 'අන්තිමට යනකම් බලන පාඩම්, රීල්ස් සහ ප්‍රචාරක වීඩියෝ.'], colour: '#ff8412', dark: true },
  { name: ['Social media management', 'සෝෂල් මීඩියා කළමනාකරණය'], line: ['We design, post and look after your pages.', 'නිර්මාණ, පෝස්ට් සහ ඔබේ පිටු අපි බලාගන්නවා.'], colour: '#d8124f', dark: false },
  { name: ['Web design', 'වෙබ් අඩවි'], line: ['Fast, sharp and made for phones first.', 'වේගවත්, ලස්සන, දුරකථනයට ගැළපෙන.'], colour: '#19c3e6', dark: true },
  { name: ['LMS setup', 'LMS පද්ධති'], line: ['Lessons, students and course sales in one place.', 'පාඩම්, සිසුන් සහ පාඨමාලා විකිණීම එකම තැනක.'], colour: '#ffc526', dark: true },
  { name: ['Marketing', 'මාකටින්'], line: ['Ads that reach the people you want.', 'ඔබට ඕන අය ළඟටම යන දැන්වීම්.'], colour: '#001f4d', dark: false, glow: '#2476ff' },
];

export const PAGES = [
  { name: 'NextGen Chemistry With Rukshan', subject: ['Chemistry', 'රසායන විද්‍යාව'] as T, href: 'https://www.facebook.com/profile.php?id=61579866021111', colour: '#0068f5', dark: false, icon: 'flask' },
  { name: 'Computing with Shanika Teacher', subject: ['Computer science', 'පරිගණක විද්‍යාව'] as T, href: 'https://www.facebook.com/profile.php?id=100070573621408', colour: '#19c3e6', dark: true, icon: 'code' },
  { name: 'Accounting with Kasun Liyanaarachchi', subject: ['Accounting', 'ගිණුම්කරණය'] as T, href: 'https://www.facebook.com/profile.php?id=100092689890327', colour: '#d8124f', dark: false, icon: 'bars' },
  { name: 'Econ With Dissa', subject: ['Economics', 'ආර්ථික විද්‍යාව'] as T, href: 'https://www.facebook.com/EconWithDissa', colour: '#ffc526', dark: true, icon: 'curve' },
];

// වැඩ: files public/work/ එකට දාලා මෙතන පේළියක් එකතු කරන්න. හිස් නම් කොටස පේන්නේ නැහැ.
// { src: '/work/reel-1.mp4', title: ['Exam tips reel', 'විභාග උපදෙස් රීල් එක'], client: 'Client name' },
export const WORK: { src: string; title: T; client: string; poster?: string }[] = [];

// Client ලා ඇත්තටම කියපු දේවල් විතරයි, අවසර අරගෙන. හිස් නම් කොටස පේන්නේ නැහැ.
// { text: ['...', '...'], name: 'Client name' },
export const REVIEWS: { text: T; name: string }[] = [];

export const CHAT: T[] = [
  ['Hi! What packages do you have?', 'හායි! Packages මොනවද තියෙන්නේ?'],
  ['Hi! What do you need?', 'හායි! ඔබට ඕන මොනවද?'],
  ['Videos and page management', 'වීඩියෝ සහ page එක බලාගන්න'],
  ['Great, sending the details now', 'හරි, විස්තර දැන්ම එවන්නම්'],
];

export const STEPS: { title: T; line: T }[] = [
  { title: ['We talk', 'කතා කරමු'], line: ['Tell us what you need.', 'ඔබට ඕන දේ කියන්න.'] },
  { title: ['We plan', 'සැලසුම් කරමු'], line: ['You see the plan and price first.', 'සැලැස්මයි මිලයි මුලින්ම පෙන්නනවා.'] },
  { title: ['We make it', 'හදලා දෙනවා'], line: ['You approve it, then it goes live.', 'ඔබ හරි කිව්වම එළියට දානවා.'] },
];

export const FAQ: { q: T; a: T }[] = [
  { q: ['Can I take just one service?', 'එක සේවාවක් විතරක් ගන්න පුළුවන්ද?'], a: ['Yes. Take one, or let us handle everything.', 'පුළුවන්. එකක් හෝ ඔක්කොම ගන්න පුළුවන්.'] },
  { q: ['Do you only work with teachers?', 'වැඩ කරන්නේ ගුරුවරුන් එක්ක විතරද?'], a: ['No. We work with businesses too.', 'නැහැ. ව්‍යාපාර එක්කත් වැඩ කරනවා.'] },
  { q: ['How much does it cost?', 'කීයක් යනවද?'], a: ['It depends on what you need. Message us and we’ll send the packages.', 'ඔබට ඕන දේ අනුව වෙනස් වෙනවා. මැසේජ් එකක් දාන්න, packages එවන්නම්.'] },
  { q: ['I already have a page. Can you take it over?', 'දැනටමත් page එකක් තියෙනවා. ඒක බාරගන්නවද?'], a: ['Yes. Send us the link and tell us what you want to change.', 'ඔව්. Link එක එවලා, වෙනස් කරන්න ඕන දේ කියන්න.'] },
];
