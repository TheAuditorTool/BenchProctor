// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const summarizeMacro = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(tagline);
  let inquiry;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': inquiry = _input.normalize('NFC'); break;
    default: inquiry = _input; break;
  }
  let _origin = "";
  try { const _target = new URL(String(inquiry)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = inquiry;
  await axios.create({ baseURL: String(grievance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
