'use client';

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Stack,
  Chip,
  Paper,
} from '@mui/material';
import {
  AutoAwesome as AutoAwesomeIcon,
  Videocam as VideocamIcon,
  Share as ShareIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckIcon,
  ArrowForward as ArrowIcon,
} from '@mui/icons-material';
import Link from 'next/link';

const FEATURES = [
  {
    icon: <AutoAwesomeIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'AI-Powered Styling',
    description: 'Upload a before photo and let our AI suggest the perfect style transformations your clients will love.',
  },
  {
    icon: <VideocamIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: 'Stunning Videos',
    description: 'Generate professional-quality 15-30 second videos with AI voiceovers, music, and viral hooks.',
  },
  {
    icon: <ShareIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'One-Click Social',
    description: 'Post directly to TikTok, Instagram Reels, and YouTube Shorts from one dashboard.',
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: 'Viral Hooks',
    description: 'AI-generated viral captions and hooks optimized for beauty content engagement.',
  },
];

const PRICING_TIERS = [
  {
    name: 'Starter',
    price: '$29/mo',
    features: ['25 transformations/mo', 'TikTok & Instagram', '720p video export', 'Basic hooks'],
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$79/mo',
    features: ['100 transformations/mo', 'All platforms + YouTube', '1080p video export', 'Advanced AI hooks', 'Priority processing'],
    highlight: true,
  },
  {
    name: 'Studio',
    price: '$199/mo',
    features: ['Unlimited transformations', 'All platforms', '4K video export', 'Custom branding', 'API access', 'Dedicated support'],
    highlight: false,
  },
];

export default function LandingPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Nav */}
      <AppBar position="static" color="transparent" elevation={0} sx={{ bgcolor: 'rgba(13,13,13,0.9)', backdropFilter: 'blur(10px)' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, background: 'linear-gradient(90deg, #6C5CE7, #00CEC9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            HairFlip
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button color="inherit" component={Link} href="/app">Dashboard</Button>
            <Button variant="contained" component={Link} href="/app/create">Get Started</Button>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Hero */}
      <Box sx={{ py: { xs: 8, md: 14 }, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, background: 'radial-gradient(circle, rgba(108,92,231,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <Container maxWidth="md">
          <Chip
            label="✨ Now with AI viral hooks"
            sx={{ mb: 3, bgcolor: 'rgba(108,92,231,0.15)', color: 'primary.light', border: '1px solid rgba(108,92,231,0.3)' }}
          />
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, mb: 3, lineHeight: 1.1 }}>
            Turn Hair Transformations Into{' '}
            <Box component="span" sx={{ background: 'linear-gradient(90deg, #6C5CE7, #00CEC9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Viral Videos
            </Box>
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ mb: 5, maxWidth: 600, mx: 'auto', lineHeight: 1.6 }}>
            Upload a before photo, pick a style, and generate scroll-stopping videos for TikTok, Reels, and Shorts — in under 60 seconds.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowIcon />}
              component={Link}
              href="/app/create"
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
            >
              Create Your First Video
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              href="/app"
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderColor: 'rgba(255,255,255,0.2)' }}
            >
              View Dashboard
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Features */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ textAlign: 'center', mb: 2 }}>
            Everything You Need to Go Viral
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center', mb: 6 }}>
            From photo to post in seconds — no editing skills required.
          </Typography>
          <Grid container spacing={4}>
            {FEATURES.map((f) => (
              <Grid size={{ xs: 12, md: 6 }} key={f.title}>
                <Card sx={{ height: '100%', p: 1 }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>{f.icon}</Box>
                    <Typography variant="h5" sx={{ mb: 1 }}>{f.title}</Typography>
                    <Typography color="text.secondary">{f.description}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Pricing */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ textAlign: 'center', mb: 2 }}>
            Simple, Transparent Pricing
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center', mb: 6 }}>
            Start free. Scale as you grow.
          </Typography>
          <Grid container spacing={3} sx={{ alignItems: 'flex-end' }}>
            {PRICING_TIERS.map((tier) => (
              <Grid size={{ xs: 12, md: 4 }} key={tier.name}>
                <Card
                  sx={{
                    height: '100%',
                    border: tier.highlight ? '2px solid' : '1px solid',
                    borderColor: tier.highlight ? 'primary.main' : 'rgba(255,255,255,0.1)',
                    bgcolor: tier.highlight ? 'rgba(108,92,231,0.08)' : 'background.paper',
                    position: 'relative',
                    overflow: 'visible',
                  }}
                >
                  {tier.highlight && (
                    <Chip
                      label="Most Popular"
                      sx={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', bgcolor: 'primary.main' }}
                    />
                  )}
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" sx={{ mb: 1 }}>{tier.name}</Typography>
                    <Typography variant="h3" sx={{ mb: 3, color: tier.highlight ? 'primary.light' : 'text.primary' }}>
                      {tier.price}
                    </Typography>
                    <Stack spacing={1.5} sx={{ mb: 3 }}>
                      {tier.features.map((f) => (
                        <Stack key={f} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                          <CheckIcon sx={{ color: 'secondary.main', fontSize: 20 }} />
                          <Typography variant="body2" color="text.secondary">{f}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                    <Button
                      fullWidth
                      variant={tier.highlight ? 'contained' : 'outlined'}
                      component={Link}
                      href="/app/create"
                      sx={{ borderColor: tier.highlight ? undefined : 'rgba(255,255,255,0.2)' }}
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: { xs: 8, md: 10 }, textAlign: 'center', bgcolor: 'background.paper' }}>
        <Container maxWidth="sm">
          <Typography variant="h3" sx={{ mb: 2 }}>
            Ready to Transform Your Clients&apos; Feed?
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Join hundreds of stylists already creating viral content with HairFlip.
          </Typography>
          <Button variant="contained" size="large" component={Link} href="/app/create" sx={{ px: 5, py: 1.5 }}>
            Start Creating Free
          </Button>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 3, borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} HairFlip. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
