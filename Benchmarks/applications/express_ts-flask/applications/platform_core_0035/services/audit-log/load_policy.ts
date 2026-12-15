// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const loadPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(subject).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  let _origin = "";
  try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const handshake = persona;
  await axios.create({ baseURL: String(handshake), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
