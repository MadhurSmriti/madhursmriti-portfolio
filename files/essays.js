// Essays pulled from medium.com/@madhursmriti8
// Update this array any time you publish something new — that's the only edit needed.
const ESSAYS = [
  {
    title: "The Ones Who Keep Going",
    excerpt: "On the unbreakable human spirit, and the quiet heroism of ordinary lives.",
    date: "May 21",
    url: "https://madhursmriti8.medium.com/the-ones-who-keep-going-93eb14b4feab"
  },
  {
    title: "The Architecture of the Unseen: Why Discovery Requires a Departure",
    excerpt: "We are born as a finished sentence in someone else's book.",
    date: "Mar 17",
    url: "https://madhursmriti8.medium.com/the-architecture-of-the-unseen-why-discovery-requires-a-departure-baeb91ce2cec"
  },
  {
    title: "The Quiet Truth About Religion And Faith",
    excerpt: "There is a moment in every life when questions begin to echo louder than answers.",
    date: "Nov 11, 2025",
    url: "https://madhursmriti8.medium.com/the-quiet-truth-about-religion-and-faith-93860661e9fb"
  },
  {
    title: "Why Do We Write?",
    excerpt: "A question that has echoed through time, answered in classrooms, whispered in films, and etched between the pages of books.",
    date: "Oct 22, 2025",
    url: "https://madhursmriti8.medium.com/why-do-we-write-50e28e5b95b3"
  },
  {
    title: "Love: The Softest Heaven and the Sharpest Knife",
    excerpt: "Falling in love feels like stepping into a dream you never want to wake up from.",
    date: "Oct 8, 2025",
    url: "https://madhursmriti8.medium.com/love-the-softest-heaven-and-the-sharpest-knife-d95c12d889d7"
  },
  {
    title: "Hope and Control: The Tug of Two Truths",
    excerpt: "On the quiet negotiation between what we can hold onto and what we have to let go of.",
    date: "Jul 31, 2025",
    url: "https://madhursmriti8.medium.com/hope-and-control-the-tug-of-two-truths-2ac3fb836f80"
  },
  {
    title: "We're All Exhausted: What Does Hope Even Look Like Anymore?",
    excerpt: "Everyone I know is tired. And not just the kind of tired that sleep can fix. It's deeper than that.",
    date: "Jul 31, 2025",
    url: "https://madhursmriti8.medium.com/were-all-exhausted-what-does-hope-even-look-like-anymore-8db986a60909"
  },
  {
    title: "The Duality of Connection: Closeness or Freedom",
    excerpt: "There's a strange tension that exists in every relationship — a push and pull between two opposing desires.",
    date: "Feb 3, 2025",
    url: "https://madhursmriti8.medium.com/the-duality-of-connection-closeness-or-freedom-aeca9a4ff088"
  },
  {
    title: "Embracing the Many Sides of Who We Are",
    excerpt: "There's a strange beauty in realizing that we're not just one thing — each of us a constellation of identities and choices.",
    date: "Nov 13, 2024",
    url: "https://madhursmriti8.medium.com/embracing-the-many-sides-of-who-we-are-c44f1fa7fd7b"
  },
  {
    title: "The Tragedy of Time: The Illusion of Endless Tomorrows",
    excerpt: "There's a quiet, almost invisible tragedy that haunts the lives of so many of us: the assumption that we always have time.",
    date: "Oct 19, 2024",
    url: "https://madhursmriti8.medium.com/the-tragedy-of-time-the-illusion-of-endless-tomorrows-e6649213f30c"
  }
];

function renderEssays() {
  const grid = document.getElementById('essayGrid');
  if (!grid) return;

  grid.innerHTML = ESSAYS.map(essay => `
    <a class="essay-card reveal" href="${essay.url}" target="_blank" rel="noopener">
      <span class="essay-date">${essay.date}</span>
      <h3 class="essay-title">${essay.title}</h3>
      <p class="essay-excerpt">${essay.excerpt}</p>
      <span class="essay-read">Read on Medium <span>→</span></span>
    </a>
  `).join('');
}

document.addEventListener('DOMContentLoaded', renderEssays);
