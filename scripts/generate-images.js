/* eslint-disable no-console */
/**
 * Build-time image generation via the Higgsfield MCP.
 * Endpoint : https://mcp.higgsfield.ai/mcp
 * Model    : nano_banana_2
 *
 * Run once locally (images are committed to /public/ai and served statically):
 *   node scripts/generate-images.js
 *
 * No runtime API calls are ever made by the site itself.
 */

const fs = require('fs');
const path = require('path');

require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

const MCP_URL = process.env.HIGGSFIELD_MCP_URL || 'https://mcp.higgsfield.ai/mcp';
const API_KEY = process.env.HIGGSFIELD_API_KEY;
const MODEL = 'nano_banana_2';
const OUT_DIR = path.join(__dirname, '..', 'public', 'ai');

const IMAGES = [
  {
    name: 'hero.jpg',
    prompt:
      'dark cinematic abstract landscape, neon blue particles, volumetric fog, 8k',
  },
  {
    name: 'about.jpg',
    prompt:
      'minimal dark studio interior, dramatic side lighting, moody architectural photography',
  },
  {
    name: 'work.jpg',
    prompt:
      'dark floating UI mockup in space, glowing edges, depth of field, cinematic',
  },
  {
    name: 'stats.jpeg',
    prompt:
      'dark abstract glowing geometric shapes, deep space, data visualization art',
  },
  {
    name: 'footer.jpeg',
    prompt: 'dark ink splash on black background, minimal editorial',
  },
];

/** Recursively search any JSON structure for the first image URL. */
function findUrl(node) {
  if (!node) return null;
  if (typeof node === 'string') {
    const m = node.match(/https?:\/\/[^\s"'<>]+\.(?:jpg|jpeg|png|webp)/i);
    return m ? m[0] : null;
  }
  if (Array.isArray(node)) {
    for (const v of node) {
      const u = findUrl(v);
      if (u) return u;
    }
    return null;
  }
  if (typeof node === 'object') {
    for (const k of Object.keys(node)) {
      const u = findUrl(node[k]);
      if (u) return u;
    }
  }
  return null;
}

async function downloadTo(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
}

async function main() {
  if (!API_KEY) {
    console.error('✗ Missing HIGGSFIELD_API_KEY in .env.local');
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // MCP SDK is ESM — load it dynamically from this CommonJS script.
  const { Client } = await import('@modelcontextprotocol/sdk/client/index.js');
  const { StreamableHTTPClientTransport } = await import(
    '@modelcontextprotocol/sdk/client/streamableHttp.js'
  );

  const transport = new StreamableHTTPClientTransport(new URL(MCP_URL), {
    requestInit: { headers: { Authorization: `Bearer ${API_KEY}` } },
  });

  const client = new Client(
    { name: 'awwwards-image-gen', version: '1.0.0' },
    { capabilities: {} }
  );

  console.log('→ Connecting to', MCP_URL);
  await client.connect(transport);

  const { tools } = await client.listTools();
  const tool =
    tools.find((t) => /generate_image|image_generate|text_to_image|^image$/i.test(t.name)) ||
    tools.find((t) => /image/i.test(t.name));

  if (!tool) {
    throw new Error(
      'No image-generation tool found. Available tools: ' +
        tools.map((t) => t.name).join(', ')
    );
  }
  console.log('→ Using MCP tool:', tool.name);

  for (const spec of IMAGES) {
    console.log('→ Generating', spec.name, '—', spec.prompt);

    const res = await client.callTool({
      name: tool.name,
      arguments: {
        model: MODEL,
        prompt: spec.prompt,
        params: { prompt: spec.prompt, model: MODEL },
      },
    });

    const dest = path.join(OUT_DIR, spec.name);

    // 1) Inline base64 image content.
    if (Array.isArray(res.content)) {
      const img = res.content.find((c) => c.type === 'image' && c.data);
      if (img) {
        fs.writeFileSync(dest, Buffer.from(img.data, 'base64'));
        console.log('  ✓ saved (inline image)');
        continue;
      }
    }

    // 2) A URL somewhere in the structured/text result.
    const url =
      findUrl(res.structuredContent) || findUrl(res.content) || findUrl(res);

    if (!url) {
      console.warn(
        '  ! no image URL returned. Raw result:',
        JSON.stringify(res).slice(0, 500)
      );
      continue;
    }

    await downloadTo(url, dest);
    console.log('  ✓ saved', spec.name);
  }

  await client.close();
  console.log('✓ Done. Images written to public/ai/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
