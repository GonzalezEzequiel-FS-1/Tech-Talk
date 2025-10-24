import { Article, People, Work, TrendingUp } from "@mui/icons-material";
const stats = [
  {
    icon: <TrendingUp className="text-black text-2xl" />,
    iconStyles:
      "w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center",
    value: 127,
    text: "Alumni Members",
    textStyles: "135deg, #00D4FF 0%, #0099CC 100%",
  },
  {
    icon: <Article className="text-black text-2xl" />,
    iconStyles:
      "w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-600 flex items-center justify-center",
    value: 89,
    text: "Blog Posts",
    textStyles: "135deg, #FF6B35 0%, #CC4522 100%",
  },
  {
    icon: <Work className="text-black text-2xl" />,
    iconStyles:
      "w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-400 to-violet-600 flex items-center justify-center",
    value: 43,
    text: "Active Projects",
    textStyles: "135deg, #A855F7 0%, #7C3AED 100%",
  },
  {
    icon: <People className="text-black text-2xl" />,
    iconStyles:
      "w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center",
    value: "2400",
    text: "Connections",
    textStyles: "135deg, #10B981 0%, #059669 100%",
  },
];
const cardData = [
  {
    icon: <Article className="text-black text-3xl" />,
    cardTitle: "Tech Blog",
    catdText:
      "Share tutorials, project breakdowns, and lessons learned. Vote on helpful content and discuss with peers.",
    cardStyles: {
      firstLayer:
        "h-full bg-gradient-to-br from-cyan-400/5 to-blue-600/5 border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-400/20 group cursor-pointer",
      secondLayer:
        "absolute inset-0 bg-gradient-to-br from-cyan-400/0 to-blue-600/0 group-hover:from-cyan-400/5 group-hover:to-blue-600/5 transition-all duration-500",
      thirdLayer:
        "w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500",
    },
  },
  {
    icon: <People className="text-black text-3xl" />,
    cardTitle: "Developer Profiles",
    catdText:
      "Browse alumni profiles, check out their projects, and connect with developers in your stack.",
    cardStyles: {
      firstLayer:
        "h-full bg-gradient-to-br from-orange-400/5 to-pink-600/5 border border-orange-400/20 hover:border-orange-400/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-orange-400/20 group cursor-pointer",
      secondLayer:
        "absolute inset-0 bg-gradient-to-br from-orange-400/0 to-pink-600/0 group-hover:from-orange-400/5 group-hover:to-pink-600/5 transition-all duration-500",
      thirdLayer:
        "w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-600 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500",
    },
  },
  {
    icon: <Work className="text-black text-3xl" />,
    cardTitle: "Project Board",
    catdText:
      "Share project ideas, find collaborators, and get feedback on your tech stack choices.",
    cardStyles: {
      firstLayer:
        "h-full bg-gradient-to-br from-purple-400/5 to-violet-600/5 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-400/20 group cursor-pointer",
      secondLayer:
        "absolute inset-0 bg-gradient-to-br from-purple-400/0 to-violet-600/0 group-hover:from-purple-400/5 group-hover:to-violet-600/5 transition-all duration-500",
      thirdLayer:
        "w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-400 to-violet-600 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500",
    },
  },
];

export { stats, cardData };
