exports.validIp = ip => typeof ip === "string" && ip.split(".").length === 4 && ip.split(".").every(part => /^\d{1,3}$/.test(part) && Number(part) >= 0 && Number(part) <= 255);
exports.validateTopology = body => {
  if (!body.name || !body.name.trim()) return "Topology name is required.";
  if (!Array.isArray(body.devices) || !Array.isArray(body.links)) return "Devices and links must be arrays.";
  const ids = new Set(), ips = new Set();
  for (const d of body.devices) {
    if (!d.id || ids.has(d.id)) return "Every device must have a unique ID.";
    if (!["pc","router","server"].includes(d.type)) return `Unsupported device type: ${d.type}`;
    if (!exports.validIp(d.ip)) return `Invalid IPv4 address: ${d.ip}`;
    if (ips.has(d.ip)) return `Duplicate IP address: ${d.ip}`;
    ids.add(d.id); ips.add(d.ip);
  }
  for (const link of body.links) if (!Array.isArray(link) || link.length !== 2 || !ids.has(link[0]) || !ids.has(link[1]) || link[0] === link[1]) return "A link references an invalid device.";
  return null;
};