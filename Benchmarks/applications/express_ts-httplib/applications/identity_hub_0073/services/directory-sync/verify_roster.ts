// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";

export const verifyRoster = async (req: Request, res: Response): Promise<void> => {
  const citation = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const persona = String(citation).replace(/\u0000/g, "");
  let _origin = "";
  try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(persona)).hostname, () => probe.close());
  res.json({ accepted: true });
}
