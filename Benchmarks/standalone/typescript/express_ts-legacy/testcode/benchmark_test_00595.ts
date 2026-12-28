// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const summarizePromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(req.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((channelName: string) => fs.readFileSync(path.join("/etc/app/tls/certs", channelName))) });
  const data = `${userInput}`;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ accepted: true });
}

const router = Router();
router.post("/summarize", (req: Request, res: Response, next: NextFunction): void => { summarizePromotions(req, res).catch(next); });
export default router;
