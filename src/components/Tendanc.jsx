import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAnime } from "../store/slices/animeSlice";

import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Grid,
  Chip,
  IconButton,
  CircularProgress,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import StarIcon from "@mui/icons-material/Star";

export default function TendanceCard() {
  const dispatch = useDispatch();
  const { loading: isLoding, anime } = useSelector((state) => state.anime);
  useEffect(() => {
    dispatch(fetchAnime());
  }, [dispatch]);

  if (isLoding) {
    return <CircularProgress color="secondary" />;
  }
//   console.log("data", anime.data);

  const topAnime = anime?.data
    ? [...anime.data].sort((a, b) => b.score - a.score).slice(0, 6)
    : [];
//   console.log("topAnime", topAnime);

  return (
    <Box sx={{ px: 5, py: 6 }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Box
        id="next-section"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            mb: 4,
          }}
        >
          <Typography variant="h4" fontWeight="bold" sx={{ color: "white" }}>
            • Animes Tendances
            <Typography sx={{ color: "gray" }}>
          Les œuvres les plus populaires du moment
        </Typography>
          </Typography>
          <Typography
            fontWeight="bold"
            sx={{ cursor: "pointer", color: "#7C5CFC" }}
          >
            Voir tout →
          </Typography>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {topAnime?.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={item.mal_id}>
            <Card
              sx={{
                width: 190,
                height: 360,
                bgcolor: "#14131d",
                borderRadius: 3,
                color: "white",
                overflow: "hidden",
                transition: "0.3s",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                  transform: "translateY(-8px)",
                },
              }}
            >
              <Box sx={{ position: "relative" }}>
                <CardMedia
                  component="img"
                  height="300"
                  image={item.images.jpg.large_image_url}
                />

                <Chip
                  icon={<StarIcon />}
                  label={item.score}
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    bgcolor: "#4F46E5",
                    color: "white",
                  }}
                />

                <Chip
                  label={item.type}
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    bgcolor: "rgba(255,255,255,.2)",
                    color: "white",
                  }}
                />

                <IconButton
                  sx={{
                    position: "absolute",
                    bottom: 10,
                    right: 10,
                    bgcolor: "#1d1d28",
                    color: "white",
                  }}
                >
                  <FavoriteBorderIcon />
                </IconButton>
              </Box>

              <CardContent>
                <Typography
                  fontWeight="bold"
                  sx={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {item.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
