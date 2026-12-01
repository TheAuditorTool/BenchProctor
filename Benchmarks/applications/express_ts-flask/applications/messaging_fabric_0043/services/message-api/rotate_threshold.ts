// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const rotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.params.id as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(caption);
  const bulletin: string = readInput();
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const note = bulletin;
  net.connect(80, new URL(String(note)).hostname);
  res.json({ accepted: true });
}
