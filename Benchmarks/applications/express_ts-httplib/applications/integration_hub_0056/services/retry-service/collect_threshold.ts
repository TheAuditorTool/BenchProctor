// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const collectThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const blurb = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(blurb);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const summary = destinations.get(String(handshake));
  if (summary === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(summary), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
