// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "Graceful fallback and evaluation-gated self-improvement in agentic systems",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "All papers, newest first.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-talks-amp-service",
          title: "talks &amp; service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Teaching and mentorship",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-research-notes",
          title: "research notes",
          description: "Essays, paper explainers, and working notes",
          section: "Navigation",
          handler: () => {
            window.location.href = "/notes/";
          },
        },{id: "news-started-my-ph-d-in-computer-science-at-the-university-of-south-carolina",
          title: 'Started my Ph.D. in Computer Science at the University of South Carolina.',
          description: "",
          section: "News",},{id: "news-joined-adt-as-an-artificial-intelligence-intern",
          title: 'Joined ADT as an Artificial Intelligence Intern.',
          description: "",
          section: "News",},{id: "news-began-serving-as-artificial-intelligence-advisor-to-adt",
          title: 'Began serving as Artificial Intelligence Advisor to ADT.',
          description: "",
          section: "News",},{id: "news-dyno-received-the-best-paper-award-at-the-aaai-2026-lamas-workshop",
          title: 'DYNO received the Best Paper Award at the AAAI 2026 LaMAS Workshop.',
          description: "",
          section: "News",},{id: "news-joined-microsoft-ai-in-redmond-as-a-data-scientist-intern",
          title: 'Joined Microsoft AI in Redmond as a Data Scientist Intern.',
          description: "",
          section: "News",},{id: "news-presented-at-the-aaai-2026-fall-symposium-series-where-i-also-served-as-a-panelist-and-session-chair",
          title: 'Presented at the AAAI 2026 Fall Symposium Series, where I also served as...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%72%69%74%76%69%6B%67@%73%63.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ritvik-g", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Qoo3fZIAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/ritvikg", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
