import {
  AppBar, Toolbar, Typography, Box, Button, Container, Grid, Card, CardContent, CardMedia, Chip, Stack
} from '@mui/material';
import PoolIcon from '@mui/icons-material/Pool';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Link from 'next/link';

const POOL_STATS = [
  { label: 'Videos Generated', value: '0', icon: <VideoLibraryIcon /> },
  { label: 'TikTok Posts', value: '0', icon: <WhatshotIcon /> },
  { label: 'Active Batches', value: '0', icon: <PoolIcon /> },
];

export default function Dashboard() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" sx={{ bgcolor: '#0a1929', borderBottom: '1px solid #1e3a5f' }}>
        <Toolbar>
          <PoolIcon sx={{ color: 'primary.main', mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, color: 'primary.main' }}>
            PoolClip
          </Typography>
          <Button color="inherit" startIcon={<DashboardIcon />}>Dashboard</Button>
          <Link href="/create" passHref legacyBehavior>
            <Button color="primary" variant="contained" sx={{ ml: 1 }}>New Video</Button>
          </Link>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            PoolClip Dashboard
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Faceless AI video generator for pool service technicians
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {POOL_STATS.map((stat) => (
            <Grid item xs={12} md={4} key={stat.label}>
              <Card sx={{ bgcolor: 'background.paper', border: '1px solid #1e3a5f' }}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ color: 'primary.main' }}>{stat.icon}</Box>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>{stat.value}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{stat.label}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>Getting Started</Typography>
        <Grid container spacing={3}>
          {[
            {
              title: 'Upload Photos',
              desc: 'Upload before and after pool photos from your service job',
              icon: <PoolIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
            },
            {
              title: 'Choose Style',
              desc: 'Select from Crystal Clear, Chemical Balance, Filter Fresh, Stain Free, or Resurface',
              icon: <AutoAwesomeIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
            },
            {
              title: 'Generate & Post',
              desc: 'Watch the AI generate your faceless video and auto-post to TikTok, Instagram, or YouTube',
              icon: <VideoLibraryIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
            },
          ].map((step) => (
            <Grid item xs={12} md={4} key={step.title}>
              <Card sx={{ bgcolor: 'background.paper', border: '1px solid #1e3a5f', height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', py: 4 }}>
                  <Box sx={{ mb: 2 }}>{step.icon}</Box>
                  <Typography variant="h6" sx={{ mb: 1 }}>{step.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{step.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>Pool Styles</Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            {['CRYSTAL_CLEAR', 'CHEMICAL_BALANCE', 'FILTER_FRESH', 'STAIN_FREE', 'RESURFACE'].map((style) => (
              <Chip
                key={style}
                label={style.replace('_', ' ')}
                sx={{ bgcolor: 'primary.dark', color: 'white', fontWeight: 600 }}
              />
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
