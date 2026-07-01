import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer 
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

export default function NaveBar() {
  return (
    <AppBar position="static" sx={{ bgcolor: "#0f0e16" }}>
      <Toolbar>
        
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          sx={{
            display: {
              xs: "flex",
              md: "none",
            },
            mr: 2,
          }}
        >
          <MenuIcon />
        </IconButton>

        {/* Logo */}
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          AniVerse
        </Typography>
        <Box
          sx={{
            display: {
              xs: "none",
              md: "flex",
            },
            gap: 2,
          }}
        >
          <Button color="inherit" component={Link} to="/">
            Accueil
          </Button>

          <Button color="inherit" >
            Animes
          </Button>

          <Button color="inherit" >
            Characters
          </Button>

          <Button color="inherit" >
            Favoris
          </Button>

          <Button color="inherit" >
            Ma Bibliothèque
          </Button>

          <Button color="inherit" >
            Mes Notes
          </Button>

          <Button color="inherit" >
            Dashboard
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}