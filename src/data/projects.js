const base = import.meta.env.BASE_URL

const projects = [
  {
    id: 1,
    title: "Block Breakers",
    date: "Mar 7, 2026",
    description: "This was one of my first coding projects. I’m proud of how much time I spent on the design. I really wanted it to feel like a retro arcade game, and I’m happy with how it turned out.",
    image: `${base}images/block-breakers.jpg`,
    link: "https://purplehippo11.github.io/block-breakers/"
  },
  {
    id: 2,
    title: "Heli Crossing",
    date: "",
    description: "I took more creative liberty with this project, especially with the sound effects and car designs. I still found myself going for a retro, pixelated look.",
    image: `${base}images/heli-crossing.jpg`,
    link: "https://purplehippo11.github.io/heli-crossing/"
  },
  {
    id: 3,
    title: "Story Game",
    date: "Nov 8, 2026",
    description: "I really enjoyed learning HTML because it showed me how webpages work and made me more curious about web design. I wanted to go all out with the spookiness at first, but I ended up giving the game a retro look.",
    image: `${base}images/mystery_game.png`,
    link: "https://purplehippo11.github.io/StoryGameDanny/"
  }
]

export default projects
