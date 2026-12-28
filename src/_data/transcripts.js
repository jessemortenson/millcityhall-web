const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "transcripts");

// Transcripts by audio filename (without .mp3). Written by podcast-promoter's `transcribe.py publish`,
// which also writes the .vtt file next to each one.
module.exports = () => {
  if (!fs.existsSync(dir)) return {};
  return Object.fromEntries(
    fs.readdirSync(dir)
      .filter(file => file.endsWith(".json"))
      .map(file => [path.basename(file, ".json"), JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"))])
  );
};
