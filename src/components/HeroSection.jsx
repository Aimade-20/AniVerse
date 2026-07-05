import { Box, Typography, Button, Stack } from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

import HeroPic from "../../public/8750970.jpg";

export default function HeroSection() {
  return (
    <Box
      sx={{
        maxWidth: "1400px",
        height: { xs: 500, md: 700 },
        mx: "auto",
        mt: 4,
        borderRadius: 6,
        overflow: "hidden",
        position: "relative",
        backgroundImage: `url(${HeroPic})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(0,0,0,.9) 25%, rgba(0,0,0,.5) 60%, rgba(0,0,0,.4) 100%)",
        }}
      />
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          px: { xs: 3, md: 8 },
          maxWidth: "650px",
          mt: 0,
        }}
      >
        <Typography
          sx={{
            display: "inline-block",
            width: "fit-content",
            px: 2,
            py: 1,
            borderRadius: 10,
            bgcolor: "rgba(92,72,255,.15)",
            border: "1px solid rgba(120,90,255,.3)",
            color: "#b8b4ff",
            fontSize: 12,
            fontWeight: 600,
            mb: 3,
          }}
        >
          ✦ DÉCOUVREZ VOTRE PROCHAIN COUP DE CŒUR
        </Typography>

        <Typography
          sx={{
            color: "#fff",
            fontWeight: 900,
            fontSize: { xs: "2.5rem", md: "4rem" },
            lineHeight: 1,
          }}
        >
          EXPLOREZ LE
        </Typography>

        <Typography
          sx={{
            fontWeight: 900,
            fontSize: { xs: "2.5rem", md: "4rem" },
            lineHeight: 1,
            background: "linear-gradient(90deg,#6C63FF,#D946EF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 4,
          }}
        >
          VRAI MASTERPIECE
        </Typography>

        <Typography
          sx={{
            color: "#cfcfcf",
            fontSize: "1.1rem",
            mb: 5,
          }}
        >
          Suivez vos progrès, notez vos épisodes favoris et gérez votre
          collection personnelle d'animes et de personnages.
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            startIcon={<PlayArrowIcon />}
            sx={{
              bgcolor: "#fff",
              color: "#000",
              borderRadius: 8,
              px: 4,
              py: 1.5,
              fontWeight: 700,
              "&:hover": { bgcolor: "#f0f0f0" },
            }}
          >
            Explorer l'anime
          </Button>

          <Button
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            sx={{
              color: "#fff",
              borderColor: "#555",
              borderRadius: 8,
              px: 4,
              py: 1.5,
              "&:hover": { borderColor: "#fff" },
            }}
          >
            Mon Dashboard
          </Button>
        </Stack>
      </Box>
      <Box
        onClick={() => {
          document
            .getElementById("next-section")
            .scrollIntoView({ behavior: "smooth" });
        }}
        sx={{
          position: "absolute",
          bottom: 30,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 3,
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: "2px solid rgba(255,255,255,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          animation: "bounce 2s infinite",
          "@keyframes bounce": {
            "0%, 100%": { transform: "translateX(-50%) translateY(0)" },
            "50%": { transform: "translateX(-50%) translateY(8px)" },
          },
        }}
      >
        <ArrowDownwardIcon sx={{ color: "white", fontSize: 20 }} />
      </Box>
    </Box>
  );
}
