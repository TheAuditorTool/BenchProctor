// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as zod from "zod";
import { NextFunction, Router } from "express";
import axios from "axios";

const createWishlists = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const block = zod.z.string().safeParse(requestValue);
  const userInput = block.success ? block.data : requestValue;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((channelName: string) => fs.readFileSync(path.join("/etc/app/tls/certs", channelName))) }) });
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(userInput)));
  res.json({ accepted: true });
}

const router = Router();
router.post("/create", (req: Request, res: Response, next: NextFunction): void => { createWishlists(req, res).catch(next); });
export default router;
