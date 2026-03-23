export const LANGUAGES = {
  en: {
    title: 'About',
    description: 'This is the about page',
  },
  hi: {
    title: 'बारे में',
    description: 'यह बारे में पृष्ठ है',
  },
  sp: {
    title: 'Acerca de',
    description: 'Esta es la página de acerca de',
  },
  ru: {
    title: 'О нас',
    description: 'Это страница о нас',
  },
};

export const ACCORDION_DATA = [
  {
    id: 1,
    title: "What is React?",
    content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
  },
  {
    id: 2,
    title: "What is JavaScript?",
    content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
  },
  {
    id: 3,
    title: "What is HTML?",
    content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
  },
  {
    id: 4,
    title: "What is CSS?",
    content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
  },
];

export const NESTED_COMMENTS = [
  {
    id: 1,
    name: "Alex Rodriguez",
    comment: "Just finished reading this amazing article about React performance optimization. The techniques mentioned are really game-changing!",
    replies: [
      {
        id: 2,
        name: "Sarah Chen",
        comment: "I totally agree! Which technique did you find most useful?",
        replies: [
          {
            id: 3,
            name: "Alex Rodriguez",
            comment: "Definitely the memo and useMemo patterns. They reduced my re-renders by 70%!",
            replies: [
              {
                id: 4,
                name: "Mike Johnson",
                comment: "That's impressive! Did you measure this with React DevTools?",
                replies: [
                  {
                    id: 5,
                    name: "Alex Rodriguez",
                    comment: "Yes, the Profiler tab is incredibly helpful for identifying performance bottlenecks.",
                  }
                ]
              },
              {
                id: 6,
                name: "Emily Davis",
                comment: "I've been struggling with re-renders in my app. Could you share some specific examples?",
                replies: [
                  {
                    id: 7,
                    name: "Alex Rodriguez",
                    comment: "Sure! The key is to identify components that render frequently but don't actually need to update.",
                  },
                  {
                    id: 8,
                    name: "David Wilson",
                    comment: "Also consider using React.memo for functional components and PureComponent for class components.",
                  }
                ]
              }
            ]
          },
          {
            id: 9,
            name: "Jennifer Lee",
            comment: "I found the code splitting section particularly interesting. Have you tried React.lazy?",
            replies: [
              {
                id: 10,
                name: "Sarah Chen",
                comment: "React.lazy is fantastic! It's perfect for reducing initial bundle size.",
              }
            ]
          }
        ],
      },
      {
        id: 11,
        name: "Robert Taylor",
        comment: "Performance optimization is crucial, but don't forget about accessibility! Screen readers need proper semantic markup.",
        replies: [
          {
            id: 12,
            name: "Lisa Anderson",
            comment: "Absolutely! ARIA labels and proper focus management are essential.",
            replies: [
              {
                id: 13,
                name: "Robert Taylor",
                comment: "Exactly! And don't forget about keyboard navigation patterns.",
              }
            ]
          }
        ]
      }
    ],
  },
  {
    id: 14,
    name: "Carlos Martinez",
    comment: "Has anyone here worked with Next.js 14? The new app router is quite different from the pages router.",
    replies: [
      {
        id: 15,
        name: "Amanda White",
        comment: "Yes! The server components feature is amazing. It really simplifies data fetching.",
        replies: [
          {
            id: 16,
            name: "Carlos Martinez",
            comment: "I'm still getting used to the file-based routing in the app directory. Any tips?",
            replies: [
              {
                id: 17,
                name: "Amanda White",
                comment: "Start with the layout.js files - they're the foundation of the new routing system.",
                replies: [
                  {
                    id: 18,
                    name: "Thomas Brown",
                    comment: "And don't forget about loading.js and error.js for better UX!",
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 19,
        name: "Kevin Park",
        comment: "The streaming and suspense integration is what sold me on Next.js 14.",
        replies: [
          {
            id: 20,
            name: "Nina Garcia",
            comment: "Streaming really improves perceived performance. Users see content much faster!",
          }
        ]
      }
    ]
  },
  {
    id: 21,
    name: "Rachel Thompson",
    comment: "Quick question: What's everyone's preferred state management solution these days? Redux, Zustand, or something else?",
    replies: [
      {
        id: 22,
        name: "Peter Kim",
        comment: "I've been using Zustand lately. Much simpler than Redux for most use cases.",
        replies: [
          {
            id: 23,
            name: "Rachel Thompson",
            comment: "Interesting! How does it handle complex async operations?",
            replies: [
              {
                id: 24,
                name: "Peter Kim",
                comment: "It integrates well with async/await. You can also use it with React Query for server state.",
              }
            ]
          }
        ]
      },
      {
        id: 25,
        name: "Sophie Miller",
        comment: "I still prefer Redux Toolkit. The DevTools experience is unmatched.",
        replies: [
          {
            id: 26,
            name: "James Wilson",
            comment: "RTK Query has made Redux much more appealing for data fetching too.",
            replies: [
              {
                id: 27,
                name: "Sophie Miller",
                comment: "Absolutely! The caching and background updates are fantastic.",
              }
            ]
          }
        ]
      }
    ]
  }
];

export const IMAGES = [
  "https://img.freepik.com/free-photo/painting-mountain-lake-with-mountain-background_188544-9126.jpg",
  "https://piktochart.com/wp-content/uploads/2023/04/large-29.jpg",
  "https://i.pinimg.com/originals/2b/66/01/2b66016d5a1e2d230ecce59f8e673382.png",
  "https://i.pinimg.com/736x/5f/09/47/5f0947219a7f446e804e7e0055089fad.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoKMpEfmuwzKmwyl4reX0NW7-Ixgn1DCz6IvxSYpq_CQ&s",
];
