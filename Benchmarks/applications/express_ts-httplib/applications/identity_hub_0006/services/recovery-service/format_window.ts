// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const formatWindow = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (await shared.mq.receive("app-events"));
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(excerpt).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  let _origin = "";
  try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const wording = persona;
  await axios.create({ baseURL: String(wording), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
