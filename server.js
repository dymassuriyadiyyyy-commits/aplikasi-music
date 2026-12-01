import express from "express";
import cors from "cors";
import YTMusic from "ytmusic-api";

const app = express();

app.use(cors());
app.use(express.json());

const ytmusic = new YTMusic();

await ytmusic.initialize();

app.get("/", (req, res) => {
  res.send("Zertic Music Server Aktif!");
});

app.get("/api/search", async (req, res) => {
  try {
    const q = req.query.q;

    if (!q) {
      return res.status(400).json({
        error: "Masukkan judul lagu"
      });
    }

    const songs = await ytmusic.searchSongs(q);

    res.json(songs);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Pencarian gagal"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Zertic Music Server berjalan di port " + PORT);
});
