import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid2,
  Link,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { FlashOn } from "@mui/icons-material";
import { HealthStatus } from "../";
import SocialButtons from "../UI/SocialButtons";
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box
      component="footer"
      className="relative mt-16 overflow-hidden"
      sx={{
        py: 8,
        background:
          "linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(20, 20, 20, 0.9) 100%)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      {}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-gradient-to-r from-cyan-400/10 to-blue-600/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-gradient-to-r from-orange-400/10 to-pink-600/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>
      <Container maxWidth="lg" className="relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 justify-center md:my-4">
          {}
          <div className="flex flex-col justify-center items-center">
            <Typography
              variant="h6"
              component="h3"
              gutterBottom
              className="font-bold mb-4"
              sx={{
                background: "linear-gradient(135deg, #00D4FF 0%, #FF6B35 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              <FlashOn className="inline mr-1" /> TechTalk Alumni
            </Typography>
            <Typography
              variant="body2"
              className="text-gray-400 mb-6 leading-relaxed max-w-[14rem]"
            >
              A network for Full Sail tech alumni. Share knowledge, connect with
              peers, and collaborate on meaningful projects.
            </Typography>
            {}
            {isMobile && <SocialButtons />}
          </div>
          {}
          <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h6"
              component="h3"
              gutterBottom
              className="font-semibold"
            >
              Quick Links
            </Typography>
            <Box className="space-y-2">
              <Link
                href="/"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                href="/blog"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/profiles"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Profiles
              </Link>
              <Link
                href="/projects"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Projects
              </Link>
            </Box>
          </Grid2>
          {}
          <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h6"
              component="h3"
              gutterBottom
              className="font-semibold"
            >
              Resources
            </Typography>
            <Box className="space-y-2">
              <Link
                href="#"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                API Documentation
              </Link>
              <Link
                href="#"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Contributing Guide
              </Link>
              <Link
                href="#"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Community Guidelines
              </Link>
              <Link
                href="#"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Support
              </Link>
            </Box>
          </Grid2>
          {}
          <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h6"
              component="h3"
              gutterBottom
              className="font-semibold"
            >
              Legal
            </Typography>
            <Box className="space-y-2">
              <Link
                href="#"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="#"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Cookie Policy
              </Link>
              <Link
                href="#"
                color="inherit"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Code of Conduct
              </Link>
            </Box>
          </Grid2>
        </div>
        {!isMobile && <SocialButtons />}
        {}
        <Box className="border-t border-white/10 mt-8 pt-6">
          <div className="flex flex-col items-center space-y-3">
            {}
            <HealthStatus />
            {}
            <Typography
              variant="body2"
              align="center"
              className="text-gray-400"
              sx={{
                "& span": {
                  background:
                    "linear-gradient(135deg, #00D4FF 0%, #FF6B35 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                },
              }}
            >
              © {currentYear} <span>TechTalk Alumni Network</span>.
            </Typography>
          </div>
        </Box>
      </Container>
    </Box>
  );
};
export default Footer;
