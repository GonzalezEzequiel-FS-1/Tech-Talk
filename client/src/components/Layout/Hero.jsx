import { RocketLaunch, MenuBook } from "@mui/icons-material";
import { Typography, Button } from "@mui/material";

const Hero = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl p-6 mb-16 bg-gradient-to-r from-cyan-400/10 via-blue-600/10 to-purple-600/10 backdrop-blur-xl border border-white/20">
      {}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[15%] left-[8%] w-1.5 h-1.5 bg-cyan-400/60 rounded-full animate-slow-ping"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="absolute top-[25%] right-[12%] w-1 h-1 bg-orange-400/50 rounded-full animate-slow-ping"
          style={{ animationDelay: "1.2s" }}
        ></div>
        <div
          className="absolute bottom-[20%] left-[25%] w-1.5 h-1.5 bg-purple-400/55 rounded-full animate-slow-ping"
          style={{ animationDelay: "0.7s" }}
        ></div>
        <div
          className="absolute top-[40%] right-[35%] w-1 h-1 bg-cyan-400/45 rounded-full animate-slow-ping"
          style={{ animationDelay: "2.1s" }}
        ></div>
        <div
          className="absolute bottom-[35%] right-[8%] w-1.5 h-1.5 bg-orange-400/50 rounded-full animate-slow-ping"
          style={{ animationDelay: "1.5s" }}
        ></div>
        <div
          className="absolute top-[60%] left-[15%] w-1 h-1 bg-purple-400/40 rounded-full animate-slow-ping"
          style={{ animationDelay: "3.2s" }}
        ></div>
        <div
          className="absolute bottom-[45%] left-[45%] w-1.5 h-1.5 bg-cyan-400/35 rounded-full animate-slow-ping"
          style={{ animationDelay: "2.8s" }}
        ></div>
      </div>
      <div className="flex flex-col items-center relative z-10 text-center">
        <Typography
          variant="h1"
          component="h1"
          gutterBottom
          className="transition-all duration-500 m-auto ease-in-out font-black text-5xl sm:text-6xl md:text-7xl mb-6"
          sx={{
            background:
              "linear-gradient(135deg, #141515 0%, #FF6B35 50%, #00D4FF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            backgroundSize: "200% 200%",
            animation: "gradientShift 3s ease-in-out infinite",
          }}
        >
          <span className="inline-block ">
            Full Sail Tech Talk
          </span>
          <br />
          <span className="relative">
            Alumni Network
            <div className="m-auto mt-6 px-4 h-1 bg-gradient-to-r from-cyan-400 to-orange-400 rounded-full"></div>
          </span>
        </Typography>
        <Typography
          variant="h5"
          component="p"
          className="mb-8 text-gray-300 max-w-2xl text-base md:text-2xl leading-relaxed"
        >
          Connect with fellow Full Sail developers, share real-world insights,
          and collaborate on projects that matter.
        </Typography>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant="contained"
            size="large"
            className="bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black font-bold px-8 py-4 rounded-2xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-400/25"
            startIcon={<RocketLaunch />}
          >
            Join the Network
          </Button>
          <Button
            variant="outlined"
            size="large"
            className="border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-2xl backdrop-blur-sm"
            startIcon={<MenuBook />}
          >
            View Projects
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
