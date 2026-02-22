import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ produtos: [] });
});

router.post("/", (req, res) => {
  console.log("PARAMS", req.params);
  console.log("QUERY", req.query);
  console.log("BODY", req.body);

  res.json({ produtos: [] });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  if (id !== "123") {
    return res.status(404).json({ error: "Produto não encontrado" });
  } else {
    res.json({ id, name: "Produto 123" });
  }
});

export default router;
