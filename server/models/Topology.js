const mongoose = require("mongoose");
const deviceSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { type: String, enum: ["pc", "router", "server"], required: true },
  name: { type: String, required: true, trim: true, maxlength: 40 },
  ip: { type: String, required: true },
  x: { type: Number, default: 80 }, y: { type: Number, default: 80 }
}, { _id: false });
const topologySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  description: { type: String, default: "" },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  devices: { type: [deviceSchema], default: [] },
  links: { type: [[String]], default: [] },
  tags: [{ type: String, trim: true }]
}, { timestamps: true });
topologySchema.index({ name: "text", description: "text", tags: "text" });
module.exports = mongoose.model("Topology", topologySchema);