const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Save or update user after login
router.post("/save", async (req, res) => {
  const { uid, name, email, photoUrl } = req.body;

  try {
    const user = await User.findOneAndUpdate(
      { uid },
      {
        $set: {
          name: name || undefined,
          email: email || undefined,
          photoUrl: photoUrl || undefined,
        },
        $setOnInsert: { createdAt: new Date() }
      },
      { upsert: true, new: true }
    );

    res.status(200).json({ success: true, user });
  } catch (err) {
    console.error("❌ User save failed:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Fetch user by UID
router.get("/:uid", async (req, res) => {
  const { uid } = req.params;

  try {
    const user = await User.findOne({ uid });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.status(200).json({ success: true, user });
  } catch (err) {
    console.error("❌ User fetch failed:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
