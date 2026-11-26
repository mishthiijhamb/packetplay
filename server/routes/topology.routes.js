const router = require("express").Router();
const Topology = require("../models/Topology");
const { protect } = require("../middleware/auth.middleware");
const { validateTopology } = require("../utils/validate");
const upload = require("../middleware/upload.middleware");
router.use(protect);
router.get("/", async (req,res,next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page)||1), limit = Math.min(50, Math.max(1, parseInt(req.query.limit)||8));
    const filter = { owner:req.user.id };
    if (req.query.q) filter.$text = { $search:req.query.q };
    if (req.query.type) filter["devices.type"] = req.query.type;
    const [items,total] = await Promise.all([
      Topology.find(filter).sort({updatedAt:-1}).skip((page-1)*limit).limit(limit).lean(),
      Topology.countDocuments(filter)
    ]);
    res.json({ items, pagination:{ page, limit, total, pages:Math.ceil(total/limit) } });
  } catch(e){next(e)}
});
router.post("/", async (req,res,next) => {
  try { const issue=validateTopology(req.body); if(issue)return res.status(400).json({message:issue});
    const item=await Topology.create({...req.body,owner:req.user.id}); res.status(201).json({item});
  } catch(e){next(e)}
});
router.get("/:id", async (req,res,next) => {
  try { const item=await Topology.findOne({_id:req.params.id,owner:req.user.id}); if(!item)return res.status(404).json({message:"Topology not found."});res.json({item}); }catch(e){next(e)}
});
router.put("/:id", async (req,res,next) => {
  try { const issue=validateTopology(req.body);if(issue)return res.status(400).json({message:issue});
    const { name, description, devices, links, tags } = req.body;
    const updates = { name, description, devices, links, tags };
    const item=await Topology.findOneAndUpdate({_id:req.params.id,owner:req.user.id},updates,{new:true,runValidators:true});
    if(!item)return res.status(404).json({message:"Topology not found."});res.json({item});
  }catch(e){next(e)}
});
router.delete("/:id", async (req,res,next) => {
  try { const item=await Topology.findOneAndDelete({_id:req.params.id,owner:req.user.id});if(!item)return res.status(404).json({message:"Topology not found."});res.json({message:"Topology deleted."}); }catch(e){next(e)}
});
router.post("/import", upload.single("topology"), async (req,res,next) => {
  try {
    if(!req.file)return res.status(400).json({message:"Choose a JSON file."});
    const fs=require("fs"), data=JSON.parse(fs.readFileSync(req.file.path,"utf8"));fs.unlinkSync(req.file.path);
    const issue=validateTopology(data);if(issue)return res.status(400).json({message:issue});
    const item=await Topology.create({...data,owner:req.user.id});res.status(201).json({item,message:"Topology imported."});
  }catch(e){next(e)}
});
module.exports = router;