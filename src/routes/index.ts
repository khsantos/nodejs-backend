import express, { RequestHandler } from "express";
import produtosRouter from "./produtos";

const router = express.Router();

router.use("/produtos", produtosRouter);

const middleware: RequestHandler = (req, res, next) => {
  console.log("Middleware executado.");
  next();
};

router.get("/ping", middleware, (req, res) => {
  console.log("Executou a rota /ping");
  res.json({ pong: true });
});

router.get("/:from/:to", (req, res) => {
  console.log("PARAMS", req.params);
  console.log("QUERY", req.query);
  console.log("BODY", req.body);

  const { from, to } = req.params;

  res.json({
    flight: { from: from.toUpperCase(), to: to.toUpperCase(), price: "421412" },
  });
});

router.get("/", (req, res) => {
  let name = "Zaratho";
  let age = 25;

  res.json({ name, age });
});

export default router;
