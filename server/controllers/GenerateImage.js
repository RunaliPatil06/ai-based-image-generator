import * as dotenv from "dotenv";
import { createError } from "../error.js";

dotenv.config();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Controller to generate Image using Pollinations AI (free, no API key needed)
export const generateImage = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    const encodedPrompt = encodeURIComponent(prompt);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=512&nologo=true&seed=${Date.now()}`;

    let response;
    // retry up to 3 times on rate limit
    for (let i = 0; i < 3; i++) {
      response = await fetch(imageUrl);
      if (response.status !== 429) break;
      await sleep(3000); // wait 3 seconds before retry
    }

    if (!response.ok) {
      return next(createError(response.status, `Pollinations AI error: ${response.statusText}`));
    }

    const buffer = await response.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");

    res.status(200).json({ photo: base64 });
  } catch (error) {
    next(createError(500, error.message));
  }
};
