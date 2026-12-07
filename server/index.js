require('dotenv').config();
const express = require('express');
const multer = require('multer');

const app = express();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 12 * 1024 * 1024, files: 2 },
  fileFilter: (_req, file, done) => {
    if (/^image\/(jpeg|png|webp)$/.test(file.mimetype)) {
      return done(null, true);
    }
    return done(new Error('Please upload JPG, PNG, or WebP images.'));
  },
});

const VTON_SPACE = 'https://sm4ll-vton-sm4ll-vton-demo.hf.space';

// Allow your local website and your deployed Vercel website.
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  ...(process.env.FRONTEND_URL || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean),
];

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.sendStatus(204);

  next();
});

app.get('/health', (_req, res) => {
  res.json({ ok: true, provider: 'Hugging Face SM4LL-VTON' });
});

// Upload an image to the temporary storage of the Gradio Space.
async function uploadToSpace(file) {
  const form = new FormData();
  const blob = new Blob([file.buffer], { type: file.mimetype });

  form.append('files', blob, file.originalname || 'image.jpg');

  const response = await fetch(${VTON_SPACE}/gradio_api/upload, {
    method: 'POST',
    body: form,
  });

  const body = await response.text();

  if (!response.ok) {
    throw new Error(The try-on service could not accept an image (HTTP ${response.status}).);
  }

  let paths;

  try {
    paths = JSON.parse(body);
  } catch {
    throw new Error('The try-on service returned an unexpected upload response.');
  }

  if (!Array.isArray(paths) || !paths[0]) {
    throw new Error('The try-on service did not return an uploaded image path.');
  }

  return paths[0];
}

// Wait for the AI-generated result.
async function waitForSpaceResult(eventId) {
  const response = await fetch(
    ${VTON_SPACE}/gradio_api/call/generate/${encodeURIComponent(eventId)}
  );

  if (!response.ok) {
    throw new Error(The try-on job could not be read (HTTP ${response.status}).);
  }

  const stream = await response.text();

  const completeLine = stream
    .split('\n')
    .find(line => line.startsWith('data: ') && line !== 'data: null');

  if (!completeLine) {
    throw new Error('The try-on service did not return a completed result. Please try again.');
  }

  let result;

  try {
    result = JSON.parse(completeLine.slice(6));
  } catch {
    throw new Error('The try-on service returned an unreadable result.');
  }

  const fileInfo = Array.isArray(result) ? result[0] : null;

  if (!fileInfo) {
    throw new Error('The AI did not return a try-on image.');
  }

  if (typeof fileInfo === 'string' && fileInfo.startsWith('data:image/')) {
    return fileInfo;
  }

  const resultUrl =
    fileInfo.url ||
    (fileInfo.path ? ${VTON_SPACE}/gradio_api/file=${fileInfo.path} : '');

  if (!resultUrl) {
    throw new Error('The AI result did not include an image URL.');
  }

  const imageResponse = await fetch(resultUrl);

  if (!imageResponse.ok) {
    throw new Error('The generated image could not be downloaded.');
  }

  const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());
  const mime = imageResponse.headers.get('content-type') || 'image/png';

  return data:${mime};base64,${imageBuffer.toString('base64')};
}

app.post(
  '/api/tryon',
  upload.fields([
    { name: 'photo', maxCount: 1 },
    { name: 'outfitImage', maxCount: 1 },
  ]),
  async (req, res) => {
    const files = req.files || {};
    const photo = files.photo?.[0];
    const outfitImage = files.outfitImage?.[0];

    if (!photo || !outfitImage) {
      return res.status(400).json({
        error: 'Both your photo and the selected outfit image are required.',
      });
    }

    try {
      const {
        outfitName = 'selected outfit',
        outfitDescription = '',
        occasion = 'everyday',
      } = req.body;

      const description = ${outfitName} ${outfitDescription}.toLowerCase();

      const workflow =
        /dress|gown|saree|sari|sherwani|suit|jumpsuit|robe/.test(description)
          ? 'dress'
          : 'top';

      const [personPath, garmentPath] = await Promise.all([
        uploadToSpace(photo),
        uploadToSpace(outfitImage),
      ]);

      const jobResponse = await fetch(${VTON_SPACE}/gradio_api/call/generate, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: [
            { path: personPath, meta: { _type: 'gradio.FileData' } },
            { path: garmentPath, meta: { _type: 'gradio.FileData' } },
            workflow,
            null,
          ],
        }),
      });

      const jobBody = await jobResponse.json().catch(() => ({}));

      if (!jobResponse.ok || !jobBody.event_id) {
        const detail =
          jobBody.error || The AI service returned HTTP ${jobResponse.status}.;

        return res.status(502).json({ error: detail });
      }

      const imageUrl = await waitForSpaceResult(jobBody.event_id);

      return res.json({
        imageUrl,
        mode: 'live',
        message: Generated by SM4LL-VTON for ${occasion}.,
      });
    } catch (error) {
      console.error('Virtual try-on error:', error.message);

      return res.status(502).json({
        error:
          error.message ||
          'The free virtual try-on service is temporarily unavailable. Please try again later.',
      });
    }
  }
);

app.use((error, _req, res, _next) => {
  if (error instanceof multer.MulterError) {
    return res.status(413).json({
      error: 'Each image must be smaller than 12 MB.',
    });
  }

  return res.status(400).json({
    error: error.message || 'Invalid image upload.',
  });
});

// Render provides PORT automatically.
const port = Number(process.env.PORT || process.env.API_PORT || 4000);

app.listen(port, '0.0.0.0', () => {
  console.log(FitMirror backend listening on port ${port});
});