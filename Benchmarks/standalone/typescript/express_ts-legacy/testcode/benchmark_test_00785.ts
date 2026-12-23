// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as nodeUtil from "util";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const restoreListings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(req.query.chapter ?? "intro");
  const memoUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(card));
  res.set("X-Chapter", memoUnit);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  net.connect(80, new URL(String(data)).hostname);
  res.json({ accepted: true });
}

const router = Router();
router.post("/restore", (req: Request, res: Response, next: NextFunction): void => { restoreListings(req, res).catch(next); });
export default router;
