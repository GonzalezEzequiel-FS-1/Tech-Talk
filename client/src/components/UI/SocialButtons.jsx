import { GitHub, LinkedIn, Twitter, Email } from '@mui/icons-material';
import { Box, IconButton } from '@mui/material';


const SocialButtons = () => {
  return (
    <Box className="flex items-center justify-center gap-3 mb-4">
      <IconButton
        size="small"
        className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 hover:scale-110"
        aria-label="GitHub"
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          "&:hover": {
            backgroundColor: "rgba(0, 212, 255, 0.1)",
            border: "1px solid rgba(0, 212, 255, 0.3)",
          },
        }}
      >
        <GitHub />
      </IconButton>
      <IconButton
        size="small"
        className="text-gray-400 hover:text-blue-400 transition-colors duration-300 hover:scale-110"
        aria-label="LinkedIn"
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          "&:hover": {
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            border: "1px solid rgba(59, 130, 246, 0.3)",
          },
        }}
      >
        <LinkedIn />
      </IconButton>
      <IconButton
        size="small"
        className="text-gray-400 hover:text-orange-400 transition-colors duration-300 hover:scale-110"
        aria-label="Twitter"
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          "&:hover": {
            backgroundColor: "rgba(255, 107, 53, 0.1)",
            border: "1px solid rgba(255, 107, 53, 0.3)",
          },
        }}
      >
        <Twitter />
      </IconButton>
      <IconButton
        size="small"
        className="text-gray-400 hover:text-purple-400 transition-colors duration-300 hover:scale-110"
        aria-label="Email"
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          "&:hover": {
            backgroundColor: "rgba(168, 85, 247, 0.1)",
            border: "1px solid rgba(168, 85, 247, 0.3)",
          },
        }}
      >
        <Email />
      </IconButton>
    </Box>
  );
}

export default SocialButtons
