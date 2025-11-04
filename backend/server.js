import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { exec } from "child_process";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/api/download", (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "No URL provided" });

  const outputDir = path.join(__dirname, "downloads");
  const command = `yt-dlp -x --audio-format mp3 -o "${outputDir}/%(title)s.%(ext)s" ${url}`;

  exec(command, (error, stdout, stderr) => {
    if (error) return res.status(500).json({ error: "Download failed" });

    const match = stdout.match(/Destination: (.*\.mp3)/);
    const filePath = match ? match[1] : null;

    if (filePath && fs.existsSync(filePath)) {
      res.download(filePath, path.basename(filePath), () => {
        setTimeout(() => fs.unlinkSync(filePath), 5000);
      });
    } else {
      res.status(500).json({ error: "File not found" });
    }
  });
});

app.listen(5000, () => console.log("✅ Backend running on http://localhost:5000"));
