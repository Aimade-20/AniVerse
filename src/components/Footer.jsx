import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#0f0e16",
        color: "white",
        width: "100%",
        py: 3,
        px: 3,
      }}
    >
      <Typography variant="h5" fontWeight="bold">
        AniVerse
      </Typography>

      <Typography sx={{ mt: 1 }}>
        Explore the anime universe from one place.
      </Typography>

      <Typography
        variant="body2"
        sx={{
          mt: 4,
          borderTop: "1px solid #333",
          pt: 2,
          textAlign: "center",
        }}
      >
        © 2026 AniVerse. All rights reserved.
      </Typography>
    </Box>
  );
}