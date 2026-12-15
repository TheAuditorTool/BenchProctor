// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const enrichSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
  const citation: string = parts.join(',');
  let _origin = "";
  try { const _target = new URL(String(citation)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const preface = citation;
  await axios.head(String(preface), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
