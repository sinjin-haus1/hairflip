'use client';

import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
  Stack,
  LinearProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  TrendingUp as TrendingUpIcon,
  Videocam as VideoIcon,
  Share as ShareIcon,
} from '@mui/icons-material';
import Link from 'next/link';

const MOCK_TRANSFORMATIONS = [
  {
    id: '1',
    clientName: 'Maya Rodriguez',
    style: 'Balayage',
    beforeUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop',
    afterUrl: 'https://images.unsplash.com/photo-1605980776111-1c0a5e1e0b7e?w=400&h=400&fit=crop',
    status: 'published',
    views: '12.4K',
    date: '2 days ago',
  },
  {
    id: '2',
    clientName: 'Jasmine Lee',
    style: 'Vibrant Color',
    beforeUrl: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&h=400&fit=crop',
    afterUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=400&fit=crop',
    status: 'draft',
    views: '—',
    date: '5 days ago',
  },
  {
    id: '3',
    clientName: 'Sophia Martinez',
    style: 'Editorial Cut',
    beforeUrl: 'https://images.unsplash.com/photo-1506634572416-48cdfe530110?w=400&h=400&fit=crop',
    afterUrl: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=400&h=400&fit=crop',
    status: 'published',
    views: '8.7K',
    date: '1 week ago',
  },
];

const STATS = [
  { label: 'Total Views', value: '24.8K', icon: <TrendingUpIcon />, color: 'secondary.main' },
  { label: 'Videos Created', value: '12', icon: <VideoIcon />, color: 'primary.main' },
  { label: 'Posted to Social', value: '9', icon: <ShareIcon />, color: '#E84393' },
];

export default function DashboardPage() {
  return (
    <Container maxWidth="xl">
      {/* Header */}
      <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between', mb: 4 }} spacing={2}>
        <Box>
          <Typography variant="h4" sx={{ mb: 0.5 }}>Dashboard</Typography>
          <Typography variant="body1" color="text.secondary">Welcome back! Here&apos;s your content overview.</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} component={Link} href="/app/create">
          New Transformation
        </Button>
      </Stack>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {STATS.map((stat) => (
          <Grid size={{ xs: 12, sm: 4 }} key={stat.label}>
            <Card>
              <CardContent>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: `${stat.color}20`, color: stat.color }}>
                    {stat.icon}
                  </Box>
                  <Box>
                    <Typography variant="h4">{stat.value}</Typography>
                    <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Transformation Plan Banner */}
      <Card sx={{ mb: 4, background: 'linear-gradient(135deg, rgba(108,92,231,0.2), rgba(0,206,201,0.1))', border: '1px solid rgba(108,92,231,0.2)' }}>
        <CardContent sx={{ py: 2.5 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} sx={{ justifyContent: 'space-between' }} spacing={2}>
            <Box>
              <Typography variant="h6">Starter Plan — 25 transformations remaining</Typography>
              <Typography variant="body2" color="text.secondary">Upgrade to Pro for unlimited videos and 4K export.</Typography>
            </Box>
            <Button variant="outlined" sx={{ borderColor: 'primary.light', color: 'primary.light', whiteSpace: 'nowrap' }}>
              Upgrade Plan
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Recent Transformations */}
      <Typography variant="h5" sx={{ mb: 3 }}>Recent Transformations</Typography>
      <Grid container spacing={3}>
        {MOCK_TRANSFORMATIONS.map((t) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={t.id}>
            <Card sx={{ cursor: 'pointer', '&:hover': { borderColor: 'primary.main' } }}>
              <Box sx={{ position: 'relative' }}>
                <CardMedia component="img" height="200" image={t.beforeUrl} alt={`${t.clientName} before`} sx={{ filter: 'brightness(0.7)' }} />
                <CardMedia
                  component="img"
                  height="200"
                  image={t.afterUrl}
                  alt={`${t.clientName} after`}
                  sx={{ position: 'absolute', top: 0, left: '50%', width: '50%', height: '100%', objectFit: 'cover', borderLeft: '2px solid white' }}
                />
                <Chip
                  label={t.status === 'published' ? 'Published' : 'Draft'}
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    bgcolor: t.status === 'published' ? 'secondary.main' : 'rgba(255,255,255,0.1)',
                    color: t.status === 'published' ? 'white' : 'text.secondary',
                  }}
                />
              </Box>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{t.clientName}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{t.style}</Typography>
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="caption" color="text.secondary">{t.date}</Typography>
                  <Typography variant="caption" sx={{ color: 'secondary.main', fontWeight: 600 }}>
                    {t.views !== '—' ? `${t.views} views` : t.views}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
