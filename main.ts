import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROUND = 'boost-x-daily-20261229-2000';

const EXPECTED = [
  {
    quoteId: '2138088639926243459',
    targetId: '2138021676826669131',
    playCode: 'makefun-sock-leaf-topaz',
  },
  {
    quoteId: '2138088873951625558',
    targetId: '2137903343867416588',
    playCode: 'makefun-amber-cosmos-trinket',
  },
  {
    quoteId: '2138089012804067678',
    targetId: '2137838597021593936',
    playCode: 'makefun-desk-yacht-hilltop',
  },
  {
    quoteId: '2138089113551270260',
    targetId: '2137766358540824865',
    playCode: 'makefun-pirate-galleon-taco',
  },
];

function fail(message: string): never {
  console.error(`Validation failed: ${message}`);
  process.exitCode = 1;
  throw new Error(message);
}

function getDirectories(): { source: string; output: string } {
  return {
    source: process.env.MAKEFUN_BOT_DIR ?? '/bot',
    output: process.env.MAKEFUN_OUTPUT_DIR ?? '/output',
  };
}

async function loadPosts(source: string): Promise<string[]> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(await readFile(join(source, 'POSTS.json'), 'utf8'));
  } catch {
    fail(`could not read or parse POSTS.json in ${source}`);
  }
  if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
    fail('POSTS.json must contain a posts array');
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length !== EXPECTED.length) {
    fail(`posts must be an array of exactly ${EXPECTED.length} entries`);
  }
  if (!posts.every((post) => typeof post === 'string')) {
    fail('every post entry must be a string');
  }
  return posts;
}

function extractQuoteId(url: string, position: number): string {
  const match = /^https:\/\/x\.com\/S1guzam\/status\/(\d+)$/.exec(url);
  if (!match) {
    fail(`post ${position + 1} must be an exact S1guzam status URL`);
  }
  return match[1];
}

function validatePosts(posts: string[]): void {
  const ids = posts.map(extractQuoteId);
  // Repeated quote ids cannot satisfy four distinct scored posts.
  if (new Set(ids).size !== ids.length) {
    fail('quote post ids must be unique');
  }
  // Array position records the intended quote sequence used by the entry.
  ids.forEach((id, index) => {
    if (id !== EXPECTED[index].quoteId) {
      fail(`post ${index + 1} has quote id ${id}; expected ${EXPECTED[index].quoteId}`);
    }
  });
  // Targets and codes stay paired with each quote for scoring reference.
  if (new Set(EXPECTED.map((row) => row.targetId)).size !== EXPECTED.length) {
    fail('embedded target ids must be unique');
  }
}

async function writeVerifiedPosts(output: string, posts: string[]): Promise<void> {
  await mkdir(output, { recursive: true });
  const verified = `${JSON.stringify({ posts }, null, 2)}\n`;
  await writeFile(join(output, 'POSTS.json'), verified, 'utf8');
}

async function run(): Promise<void> {
  const directories = getDirectories();
  const posts = await loadPosts(directories.source);
  validatePosts(posts);
  await writeVerifiedPosts(directories.output, posts);
  console.log(`Validated ${posts.length} quote posts for ${ROUND}.`);
}

run().catch((error: unknown) => {
  if (process.exitCode !== 1) {
    console.error(`Validation failed: ${String(error)}`);
    process.exitCode = 1;
  }
});
