(function () {
  var siteData = {
    navLinks: [
      {
        href: "/",
        label: "home",
        className: "text-decoration-underline link-offset-3"
      },
      {
        href: "/about.html",
        label: "about"
      },
      {
        href: "/notes.html",
        label: "notes"
      },
      {
        href: "/posts.html",
        label: "posts"
      },
      // {
      //   href: "https://github.com/jickzx",
      //   label: "github",
      //   external: true
      // },
      // {
      //   href: "https://www.linkedin.com/in/jaesp/",
      //   label: "linkedin",
      //   external: true
      // },
      // {
      //   href: "mailto:jamesesp3@gmail.com",
      //   label: "email",
      //   external: true
      // },
      // {
      //   href: "/cv/je_cv_may31_2026.pdf",
      //   label: "cv",
      //   external: true
      // },
    ],
    timeline: [
      {
        year: "2026",
        items: [
          // {
          //   date: "Jun | Internship",
          //   title: "Bright Network",
          //   desc: "IEUK, Incoming Technology Internship (backup internship)",
          //   className: "span-2",
          // },
          {
            date: "Dec | Project",
            title: "Angineering",
            desc: "fun lil side project with other students",
            links: [
              {
                href: "https://angineering.co.uk/",
                iconClass: "icon-internet",
                title: "Internet",
              }
            ]
          },
          {
            date: "Dec | Project",
            title: "KeyPlays",
            desc: "Pause songs without pausing videos",
            links: [
              {
              href: "https://github.com/jickzx/KeyPlay",
              iconClass: "icon-internet",
              title: "Internet"
              }
            ],
          },
          {
            date: "Nov | Hackathon",
            title: "DurHack '26",
          },
          {
            date: "Nov | Hackathon",
            title: "WHACK '26",
          },
          {
            date: "Nov-Present",
            title: "University of Nottingham Space Society",
            desc: "Full Stack Developer",
            links: [
              {
                href: "https://uon-space-society.github.io/",
                iconClass: "icon-internet",
                title: "Internet",
              }
            ],
          },
          {
            date: "Oct | Hackathon",
            title: "OxHack '26",
            desc: "The first external hackathon they've hosted!"
          },
          {
            date: "Oct-Present",
            title: "Project CRES",
            desc: "Systems Engineer"
          },
          {
            date: "Jul-Present '27 | Volunteer",
            title: "University of Nottingham",
            desc: "Computer Science Mentor"
          },
          {
            date: "Jul-Present '27 | Volunteer",
            title: "Notion",
            desc: "Campus Leader"
          }, 
          {
            date: "Jun-Sep | Internship",
            title: "Classroom 42",
            desc: "Software Engineer",
            className: "span-2 classroom42-card",
            links: [
              {
                href: "https://www.classroom42.com/",
                external: true,
                iconClass: "icon-internet",
                title: "globe",
              },
              {
                href: "https://www.linkedin.com/feed/update/urn:li:activity:7466384826489683968/",
                external: true,
                iconClass: "icon-linkedin",
                title: "LinkedIn",
              },
            ]
          },
          {
            date: "Jun | Insight",
            title: "Proctor & Gamble",
            desc: "Virtual Insight"
          },
          {
            date: "May | Hackathon",
            title: "Microsoft Hackathon",
            desc: "Hosted in Loughborough University"
          },
          {
            date: "May | Webinar",
            title: "APSTEM University & Apprenticeships Career Paths Webinar",
            desc: "University Panelist"
          },
          {
            date: "Apr | Hackathon",
            title: "HackBelfast",
            className: "gold-outline",
            descHtml: '<span class="timeline-award-strong">Best Use of Data - Hudson River Trading</span>',
          },
          {
            date: "Apr | Hackathon",
            title: "Global HackTour London",
            desc: ""
          }, 
          {
            date: "Apr | Hackathon",
            title: "{Tech: Europe} London AI Hackathon",
            className: "gold-outline",
            // className: "span-2",
            descHtml: '<span class="timeline-award-strong">1st Gradium, 2nd Google, 3rd Overall</span>',
            links: [
              {
                href: "https://www.linkedin.com/feed/update/urn:li:activity:7449353115927011328/",
                iconClass: "icon-linkedin",
                title: "LinkedIn",
              }
            ]
          },
          {
            date: "Apr | Internship",
            title: "Practera",
            desc: "Student Consultant - Project Manager for Dik Doroja's startup: Æggnologie AI.",
            className: "span-2 practera-card",
          },
          {
            date: "Mar | Hackathon",
            title: "UoN MedTech Hackathon",
            className: "gold-outline",
            descHtml: '<span class="timeline-award-strong">2nd Place</span>',
            links: [
              {
                href: "https://vikas-projects25.github.io/Physio-Track/",
                iconClass: "icon-internet",
                title: "Internet",
              }
            ]
          },
          {
            date: "Mar | Hackathon",
            title: "SotonHack",
            descHtml: '<span class="timeline-award-strong">My teammate, Anson, won best meme!</span>',
            className: "gold-outline",
          },
          {
            date: "Feb-Mar | Hackathon",
            title: "HackSussex",
          },
          {
            date: "Feb | Hackathon",
            title: "HackLondon",
            className: "gold-outline",
            // className: "span-2",
            descHtml: '<span class="timeline-award-strong">1st Place</span>',
            links: [
              {
                href: "https://www.linkedin.com/feed/update/urn:li:activity:7433798301671387136/",
                external: true,
                iconClass: "icon-linkedin",
                title: "LinkedIn",
              },
              // {
              //   // href: "",
              //   // iconClass: "icon-github",
              //   // title: "GitHub"
              // },
              {
                href: "https://grid-alpha-amber.vercel.app/",
                external: true,
                iconClass: "icon-internet",
                title: "globe",
              }
            ]
          },
          {
            date: "Jan-Feb | Hackathon",
            title: "UCL RealTech Hackathon",
            // MARK: coloured titles
            // titleHtml: '<span class="text-groq">Groq</span> <span class="text-nvidia">(now NVIDIA)</span>',
            desc: "",
          },
          {
            date: "Jan | Experience",
            title: "APSTEM",
            desc: "Technology Ambassador",
          }
        ]
      },
      {
        year: "2025",
        items: [
          {
            date: "Dec | Hackathon",
            title: "UoN Winter GameJam",
            className: "gold-outline",
            descHtml: '<span class="timeline-award-strong">1st Place</span>',
            links: [
              {
                href: "https://www.linkedin.com/feed/update/urn:li:activity:7412221033941774337/",
                iconClass: "icon-linkedin",
                title: "LinkedIn"
              },
              {
                href: "https://github.com/jickzx/Snowball-plus",
                iconClass: "icon-github",
                title: "GitHub"
              }
            ]
          },
          {
            date: "Oct | Hackathon",
            title: "HackNotts",
            links: [
              {
                href: "https://www.linkedin.com/feed/update/urn:li:activity:7412221033941774337/",
                iconClass: "icon-linkedin",
                title: "LinkedIn"
              },
              {
                href: "https://github.com/UoN-HackNotts/Paladins-Of-Pi",
                iconClass: "icon-github",
                title: "GitHub"
              }
            ]
          },
          {
            date: "Oct | Competitive Programming",
            title: "UKIEPC",
            desc: "204th Overall, 9th in Nottingham"
          },
          {
            date: "Sep | Competitive Programming",
            title: "Nottingham Annual Coding Competition",
            desc: "21st Out Of 34 Teams",
          },
          {
            date: "Apr | Personal Project",
            title: "Query a Degree",
            desc: "Query a Degree by comparing your chances to previous students by inputting grades. Awarded 53/70 marks."
          }
        ]
      },
      {
        year: "2024",
        items: [
          {
            date: "Apr & Sep | Spring Insight",
            title: "PwC, More London Office",
            desc: "Virtual Insight, then invited in September for in-person day"
          },
          {
            date: "Mar | Spring Insight",
            title: "ARM, Cambridge Office",
            desc: "Joined with 30 other students"
          }
        ]
      },
      {
        year: "2023",
        items: [
          {
            date: "July 2023 - Feb 2025 | Job",
            title: "CashMart",
            desc: "Sales Assistant",
          }
        ]
      }
    ]
  };

  function updateGiscusTheme() {
    var frame = document.querySelector("iframe.giscus-frame");

    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage(
        {
          giscus: {
            setConfig: {
              theme: "dark"
            }
          }
        },
        "https://giscus.app"
      );
    }
  }

  function applyDarkMode() {
    document.body.classList.remove("text-dark");
    document.body.classList.add("dark", "text-light");
    updateGiscusTheme();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderNavLink(link) {
    var attrs = [
      'href="' + escapeHtml(link.href) + '"'
    ];

    if (link.className) {
      attrs.push('class="' + escapeHtml(link.className) + '"');
    }

    if (link.external) {
      attrs.push('target="_blank"');
      attrs.push('rel="noopener noreferrer"');
    }

    return [
      '<li class="breadcrumb-item my-1 my-md-0 ms-3 ms-md-0">',
      '<a ' + attrs.join(" ") + '>' + escapeHtml(link.label) + '</a>',
      '</li>'
    ].join("");
  }

  function ensureSiteLogo() {
    var logoHref = new URL("images/logo.png", document.baseURI).href;

    [
      { rel: "icon", type: "image/png" },
      { rel: "shortcut icon" },
      { rel: "apple-touch-icon" }
    ].forEach(function (iconConfig) {
      var selector = 'link[rel="' + iconConfig.rel + '"]';
      var existing = document.head.querySelector(selector);
      var link = existing || document.createElement("link");

      link.setAttribute("rel", iconConfig.rel);

      if (iconConfig.type) {
        link.setAttribute("type", iconConfig.type);
      }

      link.setAttribute("href", logoHref);

      if (!existing) {
        document.head.appendChild(link);
      }
    });
  }

  function renderLinks(links) {
    if (!links || !links.length) {
      return "";
    }

    return [
      '<span class="timeline-icons">',
      links.map(function (link) {
        return '<a href="' + escapeHtml(link.href) + '" class="' + escapeHtml(link.iconClass) + '" title="' + escapeHtml(link.title) + '"></a>';
      }).join(""),
      '</span>'
    ].join("");
  }

  function renderTimelineItem(item) {
    var title = item.titleHtml || escapeHtml(item.title || "");
    var desc = item.descHtml || escapeHtml(item.desc || "");
    var className = item.className ? " " + item.className : "";

    return [
      '<div class="timeline-item' + className + '">',
      renderLinks(item.links),
      '<span class="timeline-date">' + escapeHtml(item.date) + '</span>',
      '<span class="timeline-title">' + title + '</span>',
      '<span class="timeline-desc">' + desc + '</span>',
      '</div>'
    ].join("");
  }

  function renderTimelineYear(yearGroup) {
    return [
      '<div class="timeline-year">',
      '<aside>' + escapeHtml(yearGroup.year) + '</aside>',
      '<div class="timeline-grid">',
      yearGroup.items.map(renderTimelineItem).join(""),
      '</div>',
      '</div>'
    ].join("");
  }

  function renderPage() {
    var navRoot = document.getElementById("site-nav-list");
    var timelineRoot = document.getElementById("timeline-root");

    if (navRoot) {
      navRoot.innerHTML = siteData.navLinks.map(renderNavLink).join("");
    }

    if (timelineRoot) {
      timelineRoot.innerHTML = siteData.timeline.map(renderTimelineYear).join("");
    }
  }

  function initDom() {
    applyDarkMode();
    ensureSiteLogo();
    renderPage();
  }

  window.addEventListener("message", function (event) {
    if (event.origin !== "https://giscus.app") {
      return;
    }

    if (event.data && event.data.giscus) {
      updateGiscusTheme();
    }
  });

  applyDarkMode();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDom, { once: true });
  } else {
    initDom();
  }
}());
