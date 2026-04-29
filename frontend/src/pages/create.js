import { useState } from 'react';
import {
  Box, Container, Typography, Card, CardContent, TextField, MenuItem, Button, Grid,
  AppBar, Toolbar, Chip, Stack, Alert, LinearProgress
} from '@mui/material';
import PoolIcon from '@mui/icons-material/Pool';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import { ApolloClient, InMemoryCache, gql, useMutation, useQuery } from '@apollo/client';
import Link from 'next/link';

const CREATE_BATCH = gql`
  mutation CreateBatch($beforeImageUrl: String!, $afterImageUrl: String!, $style: String!, $aspectRatio: String!, $poolDescription: String) {
    createBatch(beforeImageUrl: $beforeImageUrl, afterImageUrl: $afterImageUrl, style: $style, aspectRatio: $aspectRatio, poolDescription: $poolDescription) {
      _id
      status
      style
    }
  }
`;

const GENERATE_VIDEO = gql`
  mutation GenerateVideo($batchId: String!, $style: String!, $aspectRatio: String!, $platform: String) {
    generateVideo(batchId: $batchId, style: $style, aspectRatio: $aspectRatio, platform: $platform) {
      _id
      status
      cloudinaryUrl
    }
  }
`;

const BATCHES = gql`
  query Batches {
    batches {
      _id
      beforeImageUrl
      afterImageUrl
      style
      status
      createdAt
    }
  }
`;

const STYLES = [
  { value: 'CRYSTAL_CLEAR', label: '💧 Crystal Clear — murky to magnificent' },
  { value: 'CHEMICAL_BALANCE', label: '⚗️ Chemical Balance — perfect equilibrium' },
  { value: 'FILTER_FRESH', label: '✨ Filter Fresh — cleaned and refreshed' },
  { value: 'STAIN_FREE', label: '💯 Stain Free — spotless surface restored' },
  { value: 'RESURFACE', label: '🏗️ Resurface — worn to wonderful' },
];

const ASPECT_RATIOS = [
  { value: '9:16', label: '9:16 — TikTok / Instagram Reels' },
  { value: '1:1', label: '1:1 — Instagram Feed' },
  { value: '16:9', label: '16:9 — YouTube Shorts' },
];

const PLATFORMS = [
  { value: 'tiktok', label: 'TikTok' },
  { value: 'instagram', label: 'Instagram Reels' },
  { value: 'youtube', label: 'YouTube Shorts' },
];

export default function Create() {
  const [beforeImageUrl, setBeforeImageUrl] = useState('');
  const [afterImageUrl, setAfterImageUrl] = useState('');
  const [style, setStyle] = useState('CRYSTAL_CLEAR');
  const [aspectRatio, setAspectRatio] = useState('9:16');
  const [platform, setPlatform] = useState('tiktok');
  const [poolDescription, setPoolDescription] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const [createBatch] = useMutation(CREATE_BATCH);
  const [generateVideo, { loading }] = useMutation(GENERATE_VIDEO);

  const handleGenerate = async () => {
    if (!beforeImageUrl || !afterImageUrl) {
      setError('Please provide both before and after image URLs');
      return;
    }
    setError('');
    try {
      const { data } = await createBatch({
        variables: { beforeImageUrl, afterImageUrl, style, aspectRatio, poolDescription },
      });
      const batch = data.createBatch;
      const videoResult = await generateVideo({
        variables: { batchId: batch._id, style, aspectRatio, platform },
      });
      setResult(videoResult.data.generateVideo);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" sx={{ bgcolor: '#0a1929', borderBottom: '1px solid #1e3a5f' }}>
        <Toolbar>
          <PoolIcon sx={{ color: 'primary.main', mr: 1 }} />
          <Link href="/" passHref legacyBehavior>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, color: 'primary.main', cursor: 'pointer' }}>
              PoolClip
            </Typography>
          </Link>
          <Button color="inherit" startIcon={<VideoLibraryIcon />}>Videos</Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 700 }}>Generate Pool Video</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
          Upload before/after photos → get a faceless viral video
        </Typography>

        {loading && <LinearProgress sx={{ mb: 3 }} />}

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth label="Before Image URL" variant="outlined"
              value={beforeImageUrl}
              onChange={(e) => setBeforeImageUrl(e.target.value)}
              placeholder="https://..."
              helperText="URL to the 'before' pool photo"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth label="After Image URL" variant="outlined"
              value={afterImageUrl}
              onChange={(e) => setAfterImageUrl(e.target.value)}
              placeholder="https://..."
              helperText="URL to the 'after' pool photo"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField select fullWidth label="Pool Style" value={style}
              onChange={(e) => setStyle(e.target.value)}>
              {STYLES.map((s) => <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField select fullWidth label="Aspect Ratio" value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}>
              {ASPECT_RATIOS.map((a) => <MenuItem key={a.value} value={a.value}>{a.label}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField select fullWidth label="Post To" value={platform}
              onChange={(e) => setPlatform(e.target.value)}>
              {PLATFORMS.map((p) => <MenuItem key={p.value} value={p.value}>{p.label}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth label="Pool Description (optional)" variant="outlined"
              value={poolDescription}
              onChange={(e) => setPoolDescription(e.target.value)}
              placeholder="e.g. 25ft residential pool, L-shaped"
              helperText="Describe the pool for better narration"
            />
          </Grid>
        </Grid>

        {error && <Alert severity="error" sx={{ mt: 3 }}>{error}</Alert>}

        {result && (
          <Card sx={{ mt: 3, bgcolor: 'background.paper', border: '1px solid #1e3a5f' }}>
            <CardContent>
              <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>✅ Video Ready!</Typography>
              {result.cloudinaryUrl && (
                <Typography variant="body2">
                  Video URL: <a href={result.cloudinaryUrl} target="_blank" rel="noreferrer">{result.cloudinaryUrl}</a>
                </Typography>
              )}
            </CardContent>
          </Card>
        )}

        <Button
          variant="contained" size="large" fullWidth
          onClick={handleGenerate} disabled={loading}
          sx={{ mt: 3, py: 1.5, fontSize: '1.1rem', fontWeight: 700 }}
          startIcon={<VideoLibraryIcon />}
        >
          Generate Video
        </Button>

        <Stack direction="row" spacing={1} sx={{ mt: 2 }} flexWrap="wrap" useFlexGap>
          {(poolDescription ? [poolDescription] : []).map(t => (
            <Chip key={t} label={`#${t}`} size="small" />
          ))}
          <Chip label="#pooltok" size="small" />
          <Chip label="#poolcleaning" size="small" />
          <Chip label="#pooltech" size="small" />
        </Stack>
      </Container>
    </Box>
  );
}
