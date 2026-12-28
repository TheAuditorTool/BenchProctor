// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const verifySnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const note = joi.string().validate(requestValue).value;
  const _input = String(note);
  let summary;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': summary = _input.normalize('NFC'); break;
    default: summary = _input; break;
  }
  let _origin = "";
  try { const _target = new URL(String(summary)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.head(String(summary), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
