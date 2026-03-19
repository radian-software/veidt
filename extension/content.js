const models = [
  {
    name: "Gunnerkrigg Court",
    domain: "www.gunnerkrigg.com",
    firstPageUrl: "https://www.gunnerkrigg.com/?p=1",
    queries: {
      panel: [
        {
          cssSelector: ".comic_image",
        },
      ],
      previousPage: [
        {
          cssSelector: `img[src*="prev"]`,
          expectedCount: 2,
        },
      ],
      nextPage: [
        {
          cssSelector: `img[src*="next"]`,
          expectedCount: 2,
        },
      ],
      publicationDate: [
        {
          cssSelector: ".content",
        },
        {
          cssSelector: ":scope > *",
          remove: true,
        },
      ],
      commentary: [
        {
          cssSelector: ".content > p",
        },
      ],
    },
    additionalQueries: [
      {
        url: "https://www.gunnerkrigg.com/?p=1",
        chapters: [
          {
            cssSelector: `select[name="chapter"]`,
          },
          {
            cssSelector: `option[value="0"]`,
            remove: true,
          },
          {
            mapToHref: [
              {
                getAttribute: "value",
              },
              {
                formatString: "https://www.gunnerkrigg.com/?p={value}",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Sleepless Domain",
    domain: "sleeplessdomain.com",
    firstPageUrl: "https://www.sleeplessdomain.com/comic/chapter-1-cover",
    queries: {
      panel: [
        {
          cssSelector: "#cc-comic",
        },
      ],
      previousPage: [
        {
          cssSelector: ".cc-prev",
          expectedCount: 2,
        },
      ],
      nextPage: [
        {
          cssSelector: ".cc-next",
          expectedCount: 2,
        },
      ],
      publicationDate: [
        {
          cssSelector: ".cc-publishtime",
        },
      ],
    },
    additionalQueries: [
      {
        url: "https://www.sleeplessdomain.com/comic/archive",
        chapters: [
          {
            cssSelector: ".cc-storyline-header",
          },
        ],
      },
    ],
  },
  {
    name: "Pepper and Carrot",
    domain: "www.peppercarrot.com",
    firstPageUrl: "https://www.peppercarrot.com/en/article234/potion-of-flight",
    queries: {
      panel: {
        cssSelector: "article.panel",
        multiplePanels: true,
      },
      previousPage: [
        {
          cssSelector: `a[rel="prev"]`,
          expectedCount: 2,
        },
      ],
      nextPage: [
        {
          cssSelector: `a[rel="next"]`,
          expectedCount: 2,
        },
      ],
    },
    additionalQueries: [
      {
        url: "https://www.peppercarrot.com/en/webcomics/index.html",
        pages: [
          {
            cssSelector: "figure",
          },
          {
            subqueries: {
              publicationDate: [
                {
                  cssSelector: "figcaption",
                },
              ],
            },
          },
        ],
        // Every page is a chapter
        chapters: [
          {
            cssSelector: "figure",
          },
        ],
      },
    ],
  },
];

console.log("Hello, world!");
