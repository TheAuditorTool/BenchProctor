// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const pruneSchedule = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.body.multipart_field as string) || "";
  const _mod = await import("./shared.mjs");
  const handshake: string = _mod.passthrough(excerpt);
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const wording = handshake;
  http.get(wording);
  res.json({ accepted: true });
}
