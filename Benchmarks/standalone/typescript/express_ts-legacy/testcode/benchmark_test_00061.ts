// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import axios from "axios";

const listLeases = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = String(userInput).split(",").map((card) => card.trim()).join(",");
  const noteUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const outbound = { method: "get", url: String(noteUnit), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}

const router = Router();
router.post("/list", (req: Request, res: Response, next: NextFunction): void => { listLeases(req, res).catch(next); });
export default router;
