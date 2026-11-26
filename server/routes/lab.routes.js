const router = require("express").Router();
const { Readable } = require("stream");
const packetService = require("../services/packet.service");
const { protect } = require("../middleware/auth.middleware");
router.use(protect);
router.post("/trace", (req,res,next) => {
  try {
    const { devices=[], links=[], source, destination } = req.body;
    const path = packetService.findPath(devices,links,source,destination);
    if(!path)return res.status(404).json({ delivered:false, message:"Destination unreachable: no connected path exists.", path:null });
    const byId = new Map(devices.map(d=>[d.id,d]));
    res.json({ delivered:true, path:path.map(id=>byId.get(id)), hops:path.length-1, message:"Packet route found." });
  }catch(e){next(e)}
});
router.get("/export/:id", async (req,res,next) => {
  try {
    const Topology=require("../models/Topology");
    const item=await Topology.findOne({_id:req.params.id,owner:req.user.id}).lean();
    if(!item)return res.status(404).json({message:"Topology not found."});
    const payload=JSON.stringify({name:item.name,description:item.description,devices:item.devices,links:item.links,tags:item.tags},null,2);
    res.setHeader("Content-Type","application/json");
    res.setHeader("Content-Disposition",`attachment; filename="${item.name.replace(/[^a-z0-9-_]/gi,"_")}.json"`);
    Readable.from([payload]).pipe(res);
  }catch(e){next(e)}
});
module.exports=router;