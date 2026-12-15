// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import { NextFunction, Router } from "express";
import axios from "axios";

const unlockAgreements = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ accepted: true });
}

const router = Router();
router.post("/unlock", (req: Request, res: Response, next: NextFunction): void => { unlockAgreements(req, res).catch(next); });
export default router;
