export interface BlogStory {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  content: string[];
  takeaways?: string[];
}

export const blogStories: BlogStory[] = [
  {
    id: "1",
    title: "I Still Play Chess Because Programming Took My Time",
    category: "LIFE",
    date: "2026",
    readTime: "3 min read",
    excerpt:
      "I grew up loving action and puzzle games. Coding took most of my time now, but I still play chess almost every day. Here's why it stayed.",
    content: [
      "I grew up with a controller or a keyboard in my hand. Action games, puzzle games — anything that made me think or react fast. I could sit for hours trying to beat one level.",
      "Then coding happened. Between building projects, debugging and everything that comes with being a developer, gaming slowly moved to the back of my list. I still miss those long sessions, but I don't get the same free time anymore.",
      "One thing stayed though — chess. I play it almost every day now, sometimes just a few quick games, sometimes one long one. Chess feels a lot like programming to me. You plan a few moves ahead, one wrong move and you lose, and every loss tells you exactly where you went wrong.",
      "Puzzle games taught me something I still use every day: if you lose, you try again with a different approach. That's the same mindset I need when a function isn't working and I've been staring at it for an hour.",
      "I don't play like I used to. But I'm glad I still have one habit from that time — it keeps my brain sharp when coding gets heavy.",
    ],
    takeaways: [
      "Puzzle games trained my pattern recognition before I knew what to call it",
      "Losing in chess is like a failed test case — you learn more from it than from winning",
      "You don't have to quit what you love, you just find a smaller version of it",
    ],
  },
  {
    id: "2",
    title: "Why I Leave the City Alone Sometimes: Traveling Around Sylhet",
    category: "TRAVEL",
    date: "2026",
    readTime: "4 min read",
    excerpt:
      "I like going to places far from town — sometimes alone, sometimes with one friend. Big fields, tea stalls and hills around Sylhet are enough to reset my head.",
    content: [
      "When coding gets heavy and my head stops working, I don't always need a break in front of my laptop. I need to leave. Not far — just far enough that nobody knows me there.",
      "I like traveling alone, but sometimes I take one friend with me. Not a big group. One friend is enough. We don't plan much — we just pick a direction and go.",
      "Sylhet has so many places that nobody really talks about. We mostly go far from town: big open fields, tea stalls on the side of the road, small hills. Nothing fancy. Just somewhere quiet where you can sit and think.",
      "There's something about sitting in a tea stall with no signal and nowhere to be. No notifications, no bugs, no deadlines. You just watch the road, drink tea, and let your mind go empty for a while.",
      "I don't know if this is good for productivity. But I know I come back with a clearer head — and sometimes the solution to a bug shows up when I'm not even looking for it.",
    ],
    takeaways: [
      "Sometimes the best break is not a break — it's a change of place",
      "You don't need a big trip to feel refreshed, just somewhere far from your screen",
      "One friend and a tea stall is enough to reset your mind",
    ],
  },
];
