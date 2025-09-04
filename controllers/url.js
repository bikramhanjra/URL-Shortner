const {nanoid} = require("nanoid");
const URL = require("../models/url");

async function handleGenerateShortUrl(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: "URL is required" });
  const shortUrl = nanoid(8);

  await URL.create({
    shortId: shortUrl,
    redirectURL: body.url,
    visitHistory: [],
  });
  return res.render("home", {id:shortUrl});
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});
    return res.json({totalClicks:result.visitHistory.length, analytics: result.visitHistory})
}

async function handleGetByID(req, res) {
      const shortId = req.params.shortId;
        const entry = await URL.findOneAndUpdate({
            shortId
        }, {$push: {
            visitHistory: { timestamp: Date.now()},
        }
    }, { new: true })
        res.redirect(entry.redirectURL)
}

module.exports = {
  handleGenerateShortUrl,
  handleGetAnalytics,
  handleGetByID,
};
