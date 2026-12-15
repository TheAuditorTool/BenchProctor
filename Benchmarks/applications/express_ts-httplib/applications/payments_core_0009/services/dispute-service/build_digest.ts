// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";

export const buildDigest = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-forwarded-host"] as string) || "";
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const ledger: string = parts.join(',');
  let _origin = "";
  try { const _target = new URL(String(ledger)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const remittance = ledger;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(remittance)).hostname, () => probe.close());
  res.json({ accepted: true });
}
