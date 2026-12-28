// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import { NextFunction, Router } from "express";
import axios from "axios";

const archiveDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)));
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(userInput) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  res.json({ accepted: true });
}

const router = Router();
router.post("/archive", (req: Request, res: Response, next: NextFunction): void => { archiveDiscounts(req, res).catch(next); });
export default router;
