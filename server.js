import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/gene/search", async (req, res) => {
  const q = String(req.query.q ?? "");

  const url = new URL("https://normalize.cancervariants.org/gene/normalize");
  url.searchParams.set("q", q);

  const apiRes = await fetch(url);
  const data = await apiRes.json();

  const gene = data.gene;
  if (!gene) {
    return res.status(apiRes.status).json(null);
  }

  return res.status(apiRes.status).json({
    type: "FeatureContextConstraint",
    featureContext: gene,
  });
});

app.listen(3000, () => {
  console.log("Open http://localhost:3000");
});
