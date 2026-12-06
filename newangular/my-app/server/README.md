Agent prototype server

This server supports two modes:

- **Hugging Face open-source model** via `HUGGINGFACE_API_TOKEN`
- **Mock fallback** if no token is set

Run locally:

```
cd server
npm install
node index.js
```

To use Hugging Face model inference:

```
set HUGGINGFACE_API_TOKEN=your_hf_token
set HUGGINGFACE_MODEL=meta-llama/Llama-2-7b-chat-hf
node index.js
```

The backend exposes:

- `POST /api/agent/chat` for chat requests
- `GET /api/agent/health` for a quick status check

If `HUGGINGFACE_API_TOKEN` is not set the server returns a local mock response for testing.
