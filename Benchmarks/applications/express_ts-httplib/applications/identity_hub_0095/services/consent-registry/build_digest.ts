// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as net from "net";

export const buildDigest = async (req: Request, res: Response): Promise<void> => {
  const passage = (await shared.mq.receive("app-events"));
  let persona;
  try { persona = JSON.parse(passage).value || ""; }
  catch (e) { persona = String(passage); }
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const footnote = destinations.get(String(persona));
  if (footnote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(footnote)).hostname);
  res.json({ accepted: true });
}
