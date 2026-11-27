
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Stack,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
} from "@mui/material";

import CodeIcon from "@mui/icons-material/Code";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PsychologyIcon from "@mui/icons-material/Psychology";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import SportsCricketIcon from "@mui/icons-material/SportsCricket";

const skillChipSx = {
  bgcolor: "#F4F5F8",
  color: "#101B3D",
  fontWeight: 700,
  borderRadius: "8px",
  "&:hover": {
    bgcolor: "#FFB547",
    color: "#101B3D",
  },
};

function SectionTitle({ label, title }) {
  return (
    <Box sx={{ mb: 5 }}>
      <Typography
        sx={{
          color: "#FFB547",
          fontFamily: "monospace",
          fontWeight: 700,
          letterSpacing: 2,
          mb: 1,
        }}
      >
        {label}
      </Typography>

      <Typography
        variant="h3"
        sx={{
          fontSize: { xs: 32, md: 46 },
          fontWeight: 900,
          letterSpacing: "-1.5px",
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/krithiknawin",
    icon: <GitHubIcon fontSize="large" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/krithik-nawin-undefined-25bba3432",
    icon: <LinkedInIcon fontSize="large" />,
  },
];

export default function App() {
  return (
    <Box
      sx={{
        bgcolor: "#101B3D",
        color: "#F4F5F8",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/* NAVIGATION */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(16,27,61,0.97)",
          borderBottom: "1px solid #29365B",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1200,
            width: "100%",
            mx: "auto",
            minHeight: 76,
          }}
        >
          <Typography
            sx={{
              fontWeight: 900,
              fontSize: 26,
              flexGrow: 1,
              letterSpacing: -1,
            }}
          >
            KN<span style={{ color: "#FFB547" }}>.</span>
          </Typography>

          <Stack
            direction="row"
            spacing={{ xs: 0, sm: 2 }}
            sx={{
              flexWrap: "wrap",
              justifyContent: "flex-end",
            }}
          >
            {["About", "Skills", "Projects", "Contact"].map((item) => (
              <Button
                key={item}
                href={`#${item.toLowerCase()}`}
                size="small"
                sx={{
                  color: "#F4F5F8",
                  fontWeight: 600,
                  fontSize: { xs: 11, sm: 13 },
                  minWidth: "auto",
                  "&:hover": { color: "#FFB547" },
                }}
              >
                {item}
              </Button>
            ))}
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        {/* HERO */}
        <Box
          sx={{
            minHeight: "85vh",
            display: "flex",
            alignItems: "center",
            py: 10,
          }}
        >
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={8}>
              <Chip
                label="COMPUTER SCIENCE STUDENT"
                sx={{
                  bgcolor: "#25345D",
                  color: "#FFB547",
                  mb: 3,
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
              />

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: 43, sm: 56, md: 76 },
                  fontWeight: 900,
                  lineHeight: 1.08,
                  letterSpacing: { xs: "-2px", md: "-4px" },
                }}
              >
                Turning curiosity into{" "}
                <Box component="span" sx={{ color: "#FFB547" }}>
                  meaningful technology.
                </Box>
              </Typography>

              <Typography
                sx={{
                  color: "#B8C2D9",
                  fontSize: { xs: 16, md: 19 },
                  mt: 3,
                  maxWidth: 650,
                  lineHeight: 1.8,
                }}
              >
                I'm Krithik Nawin, a Computer Science student at SRMIST.
                I enjoy exploring technology, developing new skills and
                transforming creative ideas into practical solutions.
              </Typography>

              <Stack
                direction="row"
                spacing={2}
                sx={{ mt: 4, flexWrap: "wrap", rowGap: 2 }}
              >
                <Button
                  variant="contained"
                  href="#projects"
                  endIcon={<ArrowOutwardIcon />}
                  sx={{
                    bgcolor: "#FFB547",
                    color: "#101B3D",
                    fontWeight: 800,
                    px: 3,
                    py: 1.5,
                    "&:hover": { bgcolor: "#ffc66f" },
                  }}
                >
                  Explore my work
                </Button>

                <Button
                  variant="outlined"
                  href="#contact"
                  sx={{
                    color: "white",
                    borderColor: "#64749B",
                    px: 3,
                  }}
                >
                  Contact me
                </Button>
              </Stack>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  width: { xs: 210, md: 280 },
                  height: { xs: 210, md: 280 },
                  mx: "auto",
                  border: "1px solid #FFB547",
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "0 0 70px rgba(255,181,71,0.12)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 100,
                    fontWeight: 900,
                    color: "#FFB547",
                  }}
                >
                  KN
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* ABOUT */}
        <Box id="about" sx={{ py: 10, scrollMarginTop: 90 }}>
          <SectionTitle label="01 / ABOUT" title="A little about me." />

          <Typography
            sx={{
              color: "#B8C2D9",
              fontSize: 18,
              lineHeight: 1.9,
              maxWidth: 850,
            }}
          >
            I'm driven by curiosity, creativity and a genuine interest in
            how technology works. I enjoy learning programming, exploring
            web development and understanding emerging fields such as
            artificial intelligence and machine learning. My goal is to
            grow into a capable software professional with strong
            technical and problem-solving skills.
          </Typography>
        </Box>

        {/* SKILLS */}
        <Box id="skills" sx={{ py: 10, scrollMarginTop: 90 }}>
          <SectionTitle
            label="02 / CAPABILITIES"
            title="Tools & technologies."
          />

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  bgcolor: "#19284F",
                  color: "white",
                  height: "100%",
                  border: "1px solid #293B65",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <CodeIcon sx={{ color: "#FFB547", fontSize: 35 }} />

                  <Typography variant="h6" fontWeight={800} sx={{ my: 2 }}>
                    Programming
                  </Typography>

                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {["C", "Python", "Java"].map((skill) => (
                      <Chip key={skill} label={skill} sx={skillChipSx} />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  bgcolor: "#19284F",
                  color: "white",
                  height: "100%",
                  border: "1px solid #293B65",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <AutoAwesomeIcon
                    sx={{ color: "#FFB547", fontSize: 35 }}
                  />

                  <Typography variant="h6" fontWeight={800} sx={{ my: 2 }}>
                    Web & Tools
                  </Typography>

                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {[
                      "HTML",
                      "CSS",
                      "JavaScript",
                      "VS Code",
                      "Git",
                      "GitHub",
                    ].map((skill) => (
                      <Chip key={skill} label={skill} sx={skillChipSx} />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  bgcolor: "#19284F",
                  color: "white",
                  height: "100%",
                  border: "1px solid #293B65",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <PsychologyIcon
                    sx={{ color: "#FFB547", fontSize: 35 }}
                  />

                  <Typography variant="h6" fontWeight={800} sx={{ my: 2 }}>
                    Areas of Interest
                  </Typography>

                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {[
                      "Web Development",
                      "AI",
                      "Machine Learning",
                    ].map((skill) => (
                      <Chip key={skill} label={skill} sx={skillChipSx} />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* PROJECTS */}
        <Box id="projects" sx={{ py: 10, scrollMarginTop: 90 }}>
          <SectionTitle
            label="03 / SELECTED WORK"
            title="Projects & exploration."
          />

          <Card
            sx={{
              bgcolor: "#19284F",
              color: "white",
              border: "1px solid #293B65",
              maxWidth: 800,
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 5 } }}>
              <Typography
                sx={{ color: "#FFB547", fontFamily: "monospace" }}
              >
                FIRST PROJECT
              </Typography>

              <Typography variant="h4" fontWeight={800} sx={{ my: 2 }}>
                Personal Portfolio Website
              </Typography>

              <Typography sx={{ color: "#B8C2D9", lineHeight: 1.8 }}>
                A personal portfolio built with the MERN stack,
                representing my first step into software development
                and my journey of learning to turn ideas into working
                applications.
              </Typography>

              <Button
                href="https://github.com/krithiknawin"
                target="_blank"
                rel="noopener noreferrer"
                endIcon={<ArrowOutwardIcon />}
                sx={{ color: "#FFB547", mt: 3 }}
              >
                Visit GitHub
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* BEYOND CODE */}
        <Box sx={{ py: 10 }}>
          <SectionTitle
            label="04 / BEYOND CODE"
            title="More than technology."
          />

          <Card
            sx={{
              bgcolor: "#19284F",
              color: "white",
              border: "1px solid #293B65",
              maxWidth: 800,
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <SportsCricketIcon
                sx={{ color: "#FFB547", fontSize: 36 }}
              />

              <Typography variant="h5" fontWeight={800} sx={{ my: 2 }}>
                Cricket & personal growth
              </Typography>

              <Typography sx={{ color: "#B8C2D9", lineHeight: 1.8 }}>
                Being part of my school cricket team helped me appreciate
                teamwork, discipline and the value of consistent effort.
                I also enjoy exploring technology and continuously
                developing my skills.
              </Typography>
            </CardContent>
          </Card>
        </Box>

        {/* CONTACT */}
        <Box
          id="contact"
          sx={{ py: 12, textAlign: "center", scrollMarginTop: 90 }}
        >
          <SectionTitle
            label="05 / GET IN TOUCH"
            title="Let's connect."
          />

          <Typography sx={{ color: "#B8C2D9", mb: 4 }}>
            Open to learning opportunities, collaborations and conversations.
          </Typography>

          <Button
            variant="contained"
            href="mailto:krithiknawin@gmail.com"
            startIcon={<EmailOutlinedIcon />}
            sx={{
              bgcolor: "#FFB547",
              color: "#101B3D",
              fontWeight: 800,
              px: 4,
              py: 1.5,
              "&:hover": { bgcolor: "#ffc66f" },
            }}
          >
            Say hello
          </Button>

          <Stack
            direction="row"
            justifyContent="center"
            spacing={2}
            sx={{ mt: 3 }}
          >
            {socialLinks.map((social) => (
              <IconButton
                key={social.label}
                component="a"
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                sx={{
                  color: "white",
                  "&:hover": { color: "#FFB547" },
                }}
              >
                {social.icon}
              </IconButton>
            ))}
          </Stack>
        </Box>

        {/* FOOTER */}
        <Box
          sx={{
            py: 3,
            borderTop: "1px solid #29365B",
            textAlign: "center",
          }}
        >
          <Typography variant="body2" sx={{ color: "#8795B4" }}>
            © 2026 Krithik Nawin. Built with curiosity.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
