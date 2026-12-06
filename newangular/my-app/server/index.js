const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const HUGGINGFACE_API_TOKEN = process.env.HUGGINGFACE_API_TOKEN;
const HUGGINGFACE_MODEL = process.env.HUGGINGFACE_MODEL || 'meta-llama/Llama-2-7b-chat-hf';
const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama3.2';
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY || 'AIzaSyCFJfbKV35iasY3uY0t1NR4ag_gAa3wFG8';
const LOCAL_SONGS_API = process.env.LOCAL_SONGS_API || 'http://localhost:3000/songs';

function normalizeText(value) {
  return String(value || '').trim();
}

function normalizeArtistIntent(query) {
  const normalized = normalizeText(query)
    .replace(/\byovan\b/gi, 'Yuvan Shankar Raja')
    .replace(/\byuvan\b/gi, 'Yuvan Shankar Raja')
    .replace(/\barr\s*rahman\b/gi, 'A.R. Rahman')
    .replace(/\banirudh\b/gi, 'Anirudh Ravichander')
    .replace(/\byuvanshankar\s*raja\b/gi, 'Yuvan Shankar Raja');

  return normalized;
}

function extractMusicQuery(message) {
  const cleaned = normalizeText(message)
    .replace(/\s+/g, ' ')
    .replace(/^(please|can you|could you|help me|tell me|show me|find|search|recommend|suggest)\s+/i, '')
    .replace(/\b(song|songs|music|playlist|artist|album|track|tracks|list me|list)\b/gi, ' ')
    .replace(/[?!.]/g, '')
    .trim();

  if (!cleaned) {
    return null;
  }

  const finalQuery = normalizeArtistIntent(cleaned);
  const words = finalQuery.split(' ').filter(Boolean);
  if (words.length > 12) {
    return words.slice(0, 12).join(' ');
  }

  return finalQuery;
}

async function findMatchingSongs(query) {
  if (!query) return [];

  const response = await fetch(LOCAL_SONGS_API);
  if (!response.ok) {
    throw new Error(`Songs API error ${response.status}`);
  }

  const songs = await response.json();
  const text = query.toLowerCase();

  return (songs || [])
    .filter((song) => {
      const values = [song.Title, song.Artist, song.Album, song.Year].filter(Boolean);
      return values.some((value) => String(value).toLowerCase().includes(text));
    })
    .slice(0, 8)
    .map((song) => ({
      title: song.Title || song.title,
      artist: song.Artist || song.artist,
      album: song.Album || song.album,
      year: song.Year || song.year,
      url: song.url || song.audioUrl || '',
    }));
}

async function searchYouTube(query, maxResults = 5) {
  if (!YOUTUBE_API_KEY || !query) return [];

  const params = new URLSearchParams({
    part: 'snippet',
    type: 'video',
    q: query,
    maxResults: String(maxResults),
    key: YOUTUBE_API_KEY,
  });

  const response = await fetch(`https://www.googleapis.com/youtube/v3/search?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`YouTube API error ${response.status}`);
  }

  const data = await response.json();
  return (data.items || []).map((item) => ({
    title: item.snippet?.title,
    channel: item.snippet?.channelTitle,
    videoId: item.id?.videoId,
    thumbnail: item.snippet?.thumbnails?.medium?.url || null,
  }));
}

async function queryHuggingFace(message) {
  const response = await fetch(`https://api-inference.huggingface.co/models/${HUGGINGFACE_MODEL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${HUGGINGFACE_API_TOKEN}`,
    },
    body: JSON.stringify({
      inputs: message,
      parameters: {
        max_new_tokens: 250,
        temperature: 0.7,
        return_full_text: false,
      },
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Hugging Face API error ${response.status}: ${body}`);
  }

  const data = await response.json();
  if (typeof data === 'string') {
    return data;
  }
  if (Array.isArray(data) && data[0]?.generated_text) {
    return data[0].generated_text;
  }
  return JSON.stringify(data);
}

async function queryOllama(message) {
  const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      messages: [{ role: 'user', content: message }],
      stream: false,
      options: {
        temperature: 0.7,
      },
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Ollama API error ${response.status}: ${body}`);
  }

  const data = await response.json();
  return data?.message?.content || JSON.stringify(data);
}

function buildMusicPrompt(message, songs = [], youtubeResults = []) {
  const contextParts = [];

  if (songs.length) {
    contextParts.push('Songs available for reference:\n' + songs.map((song) => `- ${song.title || song.Title || 'Unknown'} by ${song.artist || song.Artist || 'Unknown'}${song.album ? ` (${song.album})` : ''}`).join('\n'));
  }

  if (youtubeResults.length) {
    contextParts.push('YouTube results:\n' + youtubeResults.map((video) => `- ${video.title || 'Unknown title'} by ${video.channel || 'Unknown channel'}${video.videoId ? ` (videoId: ${video.videoId})` : ''}`).join('\n'));
  }

  const instruction = [
    'You are a music assistant. Use only the app data and YouTube results provided below.',
    'Do not invent future releases or claim songs were released in a year that is not in the supplied data.',
    'If the user asks for a year like 2026, only mention it if the supplied data explicitly includes 2026.',
    'If the user asks for artist titles, list only the songs found in the supplied data and clearly say when results are not available.',
    'If no matching data exists, say so plainly instead of answering from general knowledge.'
  ].join(' ');

  return [instruction, ...contextParts, `User request: ${message}`].join('\n\n');
}

function shouldDisplayOnScreen(message) {
  const text = normalizeText(message).toLowerCase();
  return /(show|display|render|update|open).*?(screen|page|songs|results|list)/i.test(text)
    || /on screen/i.test(text)
    || /(display|show).*?(these|those|it|them)/i.test(text)
    || /(show.*songs|display.*songs|show.*results|display.*results)/i.test(text);
}

app.post('/api/agent/chat', async (req, res) => {
  const { message, songs = [], youtubeResults = [] } = req.body || {};
  if (!message) return res.status(400).json({ error: 'message required' });

  try {
    const normalizedQuery = extractMusicQuery(message);
    let resultSongs = Array.isArray(songs) ? songs : [];
    let resultVideos = Array.isArray(youtubeResults) ? youtubeResults : [];
    const action = shouldDisplayOnScreen(message) ? 'display_songs' : 'chat';

    if (normalizedQuery) {
      const looksLikeSearch = /\b(find|search|show|recommend|suggest|get|play|listen|songs|artist|album|track|list|year)\b/i.test(message);
      if (looksLikeSearch) {
        try {
          const localMatchSongs = await findMatchingSongs(normalizedQuery);
          if (localMatchSongs.length) {
            resultSongs = localMatchSongs;
          }

          const youtubeMatches = await searchYouTube(normalizedQuery, 5);
          if (youtubeMatches.length) {
            resultVideos = youtubeMatches;
          }
        } catch (err) {
          console.warn('Music data lookup failed:', err.message);
        }
      }
    }

    const prompt = buildMusicPrompt(message, resultSongs, resultVideos);

    if (HUGGINGFACE_API_TOKEN) {
      try {
        const text = await queryHuggingFace(prompt);
        return res.json({ reply: text, songs: resultSongs, youtubeResults: resultVideos, action });
      } catch (err) {
        console.error('Hugging Face error', err);
        return res.status(500).json({ error: 'model request failed' });
      }
    }

    try {
      const text = await queryOllama(prompt);
      return res.json({ reply: text, songs: resultSongs, youtubeResults: resultVideos, action });
    } catch (err) {
      console.error('Ollama error', err);
      const fallback = `Agent (mock): I received your message: "${message}". This is a prototype response.`;
      return res.json({ reply: fallback, songs: resultSongs, youtubeResults: resultVideos, action });
    }
  } catch (err) {
    console.error('Agent chat error', err);
    return res.status(500).json({ error: 'agent request failed' });
  }
});

app.get('/api/agent/health', (req, res) => {
  const provider = HUGGINGFACE_API_TOKEN ? 'huggingface' : 'ollama';
  res.json({ status: 'ok', model: HUGGINGFACE_API_TOKEN ? HUGGINGFACE_MODEL : OLLAMA_MODEL, provider });
});

app.listen(PORT, () => console.log(`Agent server listening on ${PORT}`));
