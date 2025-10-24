import { Article, People, TrendingUp, Work } from "@mui/icons-material";
import { Grid2, Typography } from "@mui/material";
import { stats } from "../utils/Data";
import { numberFormatter } from "../utils/formatNumber";

const CommunityStats = () => {
  return (
    <div className="relative rounded-3xl p-8 bg-gradient-to-r from-black/20 via-gray-900/20 to-black/20 backdrop-blur-xl border border-white/10 mb-16">
      <Typography
        variant="h3"
        component="h2"
        gutterBottom
        className="text-center mb-12 font-bold"
        sx={{
          background: "linear-gradient(135deg, #00D4FF 0%, #FF6B35 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Community Stats
      </Typography>

      <Grid2 container spacing={6}>
        {stats.map((card, index) => (
          <Grid2 key={index} item size={{ xs: 6, md: 3 }}>
            <div className="text-center group hover:scale-110 transition-transform duration-300">
              <div className={card.iconStyles}>{card.icon}</div>
              <Typography
                variant="h2"
                component="div"
                className="font-black mb-2 text-4xl sm:text-5xl lg:text-6xl"
                sx={{
                  background: `linear-gradient(${card.textStyles})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {numberFormatter(card.value)}
              </Typography>

              <Typography className="text-gray-400 font-medium text-sm sm:text-base lg:text-lg">
                {card.text}
              </Typography>
            </div>
          </Grid2>
        ))}
      </Grid2>
    </div>
  );
};

export default CommunityStats;
