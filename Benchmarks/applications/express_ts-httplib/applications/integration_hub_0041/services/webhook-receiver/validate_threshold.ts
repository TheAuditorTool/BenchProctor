// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  let handshake;
  try { handshake = JSON.parse(synopsis).value || synopsis; }
  catch (e) { handshake = synopsis; }
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const note = destinations.get(String(handshake));
  if (note === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(note), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
