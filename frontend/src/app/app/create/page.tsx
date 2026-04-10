'use client';

import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stack,
  CircularProgress,
  Alert,
  Paper,
  Divider,
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
  PlayArrow as PlayIcon,
  Download as DownloadIcon,
  Image as ImageIcon,
} from '@mui/icons-material';
import { useState, useRef } from 'react';
import { useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client';

const STYLES = ['dramatic', 'fresh', 'balayage', 'vibrant', 'editorial', 'natural', 'bold', 'soft'];
const ASPECT_RATIOS = [
  { value: '9:16', label: 'TikTok / Reels (9:16)', desc: '1080×1920' },
  { value: '1:1', label: 'Instagram Post (1:1)', desc: '1080×1080' },
  { value: '16:9', label: 'YouTube Shorts (16:9)', desc: '1920×1080' },
];

const FALLBACK_HOOKS = [
  'POV: Your client came in for a change and walked out looking like a whole new person',
  'She sat down for a transformation and what happened next broke the internet',
  'The before pic is already embarrassing enough... watch the after',
  "She didn't leave the salon. She ascended.",
  'POV: Your hair has been through a lot. This was the reset it needed.',
  'The moment this transformation dropped, everyone asked for her colorist',
];

const CREATE_TRANSFORMATION = gql`
  mutation CreateTransformation($stylistId: String!, $clientName: String!, $beforeImageBase64: String, $afterImageBase64: String) {
    createTransformation(stylistId: $stylistId, clientName: $clientName, beforeImageBase64: $beforeImageBase64, afterImageBase64: $afterImageBase64) {
      _id
      clientName
      beforeImageUrl
      afterImageUrl
      status
    }
  }
`;

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function randomHook() {
  return FALLBACK_HOOKS[Math.floor(Math.random() * FALLBACK_HOOKS.length)];
}

export default function CreateTransformationPage() {
  const [clientName, setClientName] = useState('');
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const [beforeBase64, setBeforeBase64] = useState('');
  const [afterBase64, setAfterBase64] = useState('');
  const [style, setStyle] = useState('balayage');
  const [aspectRatio, setAspectRatio] = useState('9:16');
  const [hookText, setHookText] = useState('');
  const [status, setStatus] = useState<'idle' | 'uploading' | 'generating' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const beforeInputRef = useRef<HTMLInputElement>(null);
  const afterInputRef = useRef<HTMLInputElement>(null);

  const [createTransformation] = useMutation<{ createTransformation: Record<string, unknown> }>(CREATE_TRANSFORMATION);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, side: 'before' | 'after') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const b64 = await fileToBase64(file);
    if (side === 'before') {
      setBeforeFile(file);
      setBeforeBase64(b64);
    } else {
      setAfterFile(file);
      setAfterBase64(b64);
    }
  };

  const handleGenerateHook = () => {
    if (!clientName) return;
    setStatus('generating');
    setTimeout(() => {
      setHookText(randomHook());
      setStatus('idle');
    }, 800);
  };

  const handleSubmit = async () => {
    if (!clientName || !beforeBase64 || !afterBase64) {
      setError('Please fill in all fields and upload both images.');
      return;
    }
    setError('');
    setStatus('uploading');
    try {
      const { data } = await createTransformation({
        variables: {
          stylistId: 'demo-stylist',
          clientName,
          beforeImageBase64: beforeBase64,
          afterImageBase64: afterBase64,
        },
      });
      setResult(data?.createTransformation ?? null);
      setStatus('done');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 1 }}>Create Transformation</Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Upload before &amp; after photos, pick a style, and generate a viral video.
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {status === 'done' && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Transformation created successfully! Your video will be ready shortly.
        </Alert>
      )}

      <Grid container spacing={4}>
        {/* Left: Inputs */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Stack spacing={3}>
            {/* Client Name */}
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Client Details</Typography>
                <TextField
                  fullWidth
                  label="Client Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Maya Rodriguez"
                />
              </CardContent>
            </Card>

            {/* Image Upload */}
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Photos</Typography>
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <Paper
                      onClick={() => beforeInputRef.current?.click()}
                      sx={{
                        p: 3,
                        textAlign: 'center',
                        cursor: 'pointer',
                        border: '2px dashed',
                        borderColor: beforeBase64 ? 'secondary.main' : 'rgba(255,255,255,0.2)',
                        borderRadius: 2,
                        bgcolor: beforeBase64 ? 'rgba(0,206,201,0.05)' : 'transparent',
                        transition: 'all 0.2s',
                        '&:hover': { borderColor: 'primary.main', bgcolor: 'rgba(108,92,231,0.05)' },
                      }}
                    >
                      {beforeBase64 ? (
                        <Box>
                          <img src={beforeBase64} alt="Before" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 8 }} />
                          <Typography variant="caption" sx={{ mt: 1, display: 'block', color: 'secondary.main' }}>{beforeFile?.name}</Typography>
                        </Box>
                      ) : (
                        <Stack spacing={1} sx={{ alignItems: 'center' }}>
                          <UploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">Before Photo</Typography>
                        </Stack>
                      )}
                      <input ref={beforeInputRef} type="file" accept="image/*" hidden onChange={(e) => handleFileChange(e, 'before')} />
                    </Paper>
                  </Grid>
                  <Grid size={6}>
                    <Paper
                      onClick={() => afterInputRef.current?.click()}
                      sx={{
                        p: 3,
                        textAlign: 'center',
                        cursor: 'pointer',
                        border: '2px dashed',
                        borderColor: afterBase64 ? 'secondary.main' : 'rgba(255,255,255,0.2)',
                        borderRadius: 2,
                        bgcolor: afterBase64 ? 'rgba(0,206,201,0.05)' : 'transparent',
                        transition: 'all 0.2s',
                        '&:hover': { borderColor: 'primary.main', bgcolor: 'rgba(108,92,231,0.05)' },
                      }}
                    >
                      {afterBase64 ? (
                        <Box>
                          <img src={afterBase64} alt="After" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 8 }} />
                          <Typography variant="caption" sx={{ mt: 1, display: 'block', color: 'secondary.main' }}>{afterFile?.name}</Typography>
                        </Box>
                      ) : (
                        <Stack spacing={1} sx={{ alignItems: 'center' }}>
                          <UploadIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">After Photo</Typography>
                        </Stack>
                      )}
                      <input ref={afterInputRef} type="file" accept="image/*" hidden onChange={(e) => handleFileChange(e, 'after')} />
                    </Paper>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Style & Aspect Ratio */}
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Style &amp; Format</Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel>Hair Style</InputLabel>
                      <Select value={style} label="Hair Style" onChange={(e) => setStyle(e.target.value)}>
                        {STYLES.map((s) => <MenuItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</MenuItem>)}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel>Aspect Ratio</InputLabel>
                      <Select value={aspectRatio} label="Aspect Ratio" onChange={(e) => setAspectRatio(e.target.value)}>
                        {ASPECT_RATIOS.map((r) => <MenuItem key={r.value} value={r.value}>{r.label}</MenuItem>)}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Hook Text */}
            <Card>
              <CardContent>
                <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6">Viral Hook</Typography>
                  <Button size="small" onClick={handleGenerateHook} disabled={!clientName || status === 'generating'}>
                    {status === 'generating' ? <CircularProgress size={16} /> : '✨ AI Generate'}
                  </Button>
                </Stack>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Caption / Hook"
                  value={hookText}
                  onChange={(e) => setHookText(e.target.value)}
                  placeholder="Write a catchy hook or let AI generate one..."
                  helperText="This text will be voice-over'd in your video"
                />
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        {/* Right: Preview */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ position: 'sticky', top: 24 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Preview</Typography>
              <Box sx={{ bgcolor: '#0D0D0D', borderRadius: 2, p: 2, mb: 3 }}>
                {beforeBase64 || afterBase64 ? (
                  <Box sx={{ position: 'relative', borderRadius: 2, overflow: 'hidden', aspectRatio: aspectRatio.replace(':', '/') }}>
                    {beforeBase64 && (
                      <Box sx={{ position: aspectRatio === '9:16' ? 'absolute' : 'relative', width: aspectRatio === '9:16' ? '50%' : '100%', height: '100%' }}>
                        <img src={beforeBase64} alt="Before" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }} />
                      </Box>
                    )}
                    {afterBase64 && (
                      <Box sx={{ position: 'absolute', top: 0, left: aspectRatio === '9:16' ? '50%' : 0, width: aspectRatio === '9:16' ? '50%' : '100%', height: '100%' }}>
                        <img src={afterBase64} alt="After" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </Box>
                    )}
                    {hookText && (
                      <Typography sx={{ position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center', fontSize: aspectRatio === '9:16' ? 14 : 18, color: 'white', textShadow: '0 1px 4px rgba(0,0,0,0.8)', px: 2 }}>
                        {hookText}
                      </Typography>
                    )}
                  </Box>
                ) : (
                  <Stack spacing={2} sx={{ py: 6, alignItems: 'center' }}>
                    <ImageIcon sx={{ fontSize: 60, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">Upload photos to see preview</Typography>
                  </Stack>
                )}
              </Box>

              {/* Settings Summary */}
              <Stack spacing={1} sx={{ mb: 3 }}>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)' }} />
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Style</Typography>
                  <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>{style}</Typography>
                </Stack>
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Aspect Ratio</Typography>
                  <Typography variant="body2">{aspectRatio}</Typography>
                </Stack>
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Platform</Typography>
                  <Typography variant="body2">{aspectRatio === '9:16' ? 'TikTok / Reels' : aspectRatio === '1:1' ? 'Instagram' : 'YouTube'}</Typography>
                </Stack>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)' }} />
              </Stack>

              <Button
                fullWidth
                variant="contained"
                size="large"
                startIcon={status === 'uploading' || status === 'generating' ? <CircularProgress size={20} color="inherit" /> : <PlayIcon />}
                disabled={status === 'uploading' || status === 'generating'}
                onClick={handleSubmit}
                sx={{ py: 1.5 }}
              >
                {status === 'uploading' ? 'Uploading Photos...' : status === 'generating' ? 'Generating Hook...' : 'Generate Video'}
              </Button>

              {status === 'done' && (
                <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                  <Button fullWidth variant="outlined" startIcon={<DownloadIcon />} sx={{ borderColor: 'rgba(255,255,255,0.2)' }}>Download</Button>
                  <Button fullWidth variant="outlined" startIcon={<PlayIcon />} sx={{ borderColor: 'rgba(255,255,255,0.2)' }}>Share</Button>
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
