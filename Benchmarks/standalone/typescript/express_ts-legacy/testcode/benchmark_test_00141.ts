// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import * as zod from "zod";
import { NextFunction, Router } from "express";
import axios from "axios";

const cancelRewards = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const strip: string[] = [];
  strip.push(String(userInput));
  const data = strip.join("");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((snapshotLeaf: string) => fs.readFileSync(path.join("/etc/app/tls/certs", snapshotLeaf))) }) });
  res.json({ accepted: true });
}

const router = Router();
router.post("/cancel", (req: Request, res: Response, next: NextFunction): void => { cancelRewards(req, res).catch(next); });
export default router;
