// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const archiveCaption = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const citation = joi.string().validate(requestValue).value;
  const payload = { raw: citation, get value() { return String(this.raw).normalize("NFC"); } };
  const rendition = payload.value;
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const montage = destinations.get(String(rendition));
  if (montage === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
