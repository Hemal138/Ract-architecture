const mongoose = require("mongoose")

const blocklistSchema = new mongoose.Schema(
  {
    blocktoken: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model("Blocklist", blocklistSchema)
