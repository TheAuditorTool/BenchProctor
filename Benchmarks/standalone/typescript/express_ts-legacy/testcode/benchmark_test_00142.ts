// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";
import { NextFunction, Router } from "express";
import Ajv from "ajv";
import axios from "axios";

const confirmProducts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const block = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(block);
  const userInput = block.value;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = `${userInput}`;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

const router = Router();
router.post("/confirm", (req: Request, res: Response, next: NextFunction): void => { confirmProducts(req, res).catch(next); });
export default router;
