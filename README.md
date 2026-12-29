# Veriflied AI Image Detector

Check whether an image is AI-generated. Veriflied is ranked #1 on 4 public benchmarks, and every result is published with its dataset, source and date: https://www.veriflied.ai/en/benchmarks

**Try it free, no sign-up:** https://www.veriflied.ai/en/ai-image-detector

This repository holds the public connection details and code examples for using Veriflied from an AI assistant (MCP) or from your own code (REST API).

## What you get

The answer is one of two outcomes:

- **Signs of AI**
- **No clear signs of AI**

Images are processed in the EU and are not stored.

## Use it inside an AI assistant (MCP)

Veriflied runs a remote MCP server, listed in the official MCP Registry as `ai.veriflied/image-detector`.

| | |
|---|---|
| Server URL | `https://www.veriflied.dk/mcp` |
| Transport | Streamable HTTP |
| Sign-in | OAuth, with a free Veriflied account (5 checks a month) |

Add the URL as a custom connector in Claude, or as a remote MCP server in any client that supports Streamable HTTP with OAuth. Then ask in plain words: "Is this image AI-generated?"

Setup guides with screenshots: https://www.veriflied.ai/en/plugins

Example client configuration (clients that read `mcpServers`):

```json
{
  "mcpServers": {
    "veriflied": {
      "type": "http",
      "url": "https://www.veriflied.dk/mcp"
    }
  }
}
```

## Use it from your own code (REST API)

Create an API key and find your base URL at https://www.veriflied.dk/en/developers

```bash
curl "$VERIFLIED_URL/customer/v1/predict" \
  -H "X-API-Key: $VERIFLIED_KEY" \
  -F "image=@photo.jpg"
```

Send one original file per request in the multipart field `image`. Read `predictions[0].display.band` in the response:

| `display.band` | Meaning |
|---|---|
| `AI_GENERATED` | Signs of AI |
| `REAL`, `PROBABLY_REAL` | No clear signs of AI |

Runnable examples: [`examples/check_image.py`](examples/check_image.py), [`examples/check_image.mjs`](examples/check_image.mjs), [`examples/check_image.sh`](examples/check_image.sh).

## In the browser

- Chrome: https://chromewebstore.google.com/detail/veriflied-ai-image-detect/emdabhkgjfifbmnkfigboncliiaakboo
- Firefox: https://addons.mozilla.org/en-US/firefox/addon/veriflied-ai-image-detector/

Right-click any image and choose "Analyse with Veriflied".

## Benchmarks

Veriflied is measured on public datasets published by independent researchers. Rankings, per-dataset results and results per image generator: https://www.veriflied.ai/en/benchmarks

Researchers who publish their evaluation can get a free evaluation key: contact@veriflied.dk

## About

Veriflied ApS, Copenhagen, Denmark. https://www.veriflied.ai

The examples in this repository are released under the MIT License. The Veriflied service itself is covered by the terms at https://www.veriflied.ai/en/terms
