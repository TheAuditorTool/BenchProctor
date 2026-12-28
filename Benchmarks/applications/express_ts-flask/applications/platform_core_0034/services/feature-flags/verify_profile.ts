// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import axios from "axios";

export const verifyProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const handshake = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", subtitle);
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const persona = destinations.get(String(handshake));
  if (persona === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.create({ baseURL: String(persona), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
