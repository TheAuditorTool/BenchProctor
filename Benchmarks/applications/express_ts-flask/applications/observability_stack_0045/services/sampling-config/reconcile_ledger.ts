// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const reconcileLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const cohort = tokens.join(' ');
  let _origin = "";
  try { const _target = new URL(String(cohort)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.head(String(cohort), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
