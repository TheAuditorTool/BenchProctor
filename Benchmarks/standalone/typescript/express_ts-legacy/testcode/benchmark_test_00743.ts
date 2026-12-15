// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import axios from "axios";

const notifyVouchers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(processed), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}

const router = Router();
router.post("/notify", (req: Request, res: Response, next: NextFunction): void => { notifyVouchers(req, res).catch(next); });
export default router;
