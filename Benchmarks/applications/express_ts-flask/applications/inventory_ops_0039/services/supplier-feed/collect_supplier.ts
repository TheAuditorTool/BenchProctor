// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const collectSupplier = async (req: Request, res: Response): Promise<void> => {
  const snippet = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(snippet);
  let _origin = "";
  try { const _target = new URL(String(backorder)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.post(String(backorder), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
