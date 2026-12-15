// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as net from "net";

export const archiveWindow = async (req: Request, res: Response): Promise<void> => {
  const notice = (await shared.mq.receive("app-events"));
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(notice);
  let _origin = "";
  try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const subject = persona;
  net.connect(80, new URL(String(subject)).hostname);
  res.json({ accepted: true });
}
