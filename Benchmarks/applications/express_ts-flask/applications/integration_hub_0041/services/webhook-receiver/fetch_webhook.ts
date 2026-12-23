// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const fetchWebhook = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const handshake = String(synopsis).replace(/\u0000/g, "");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const note = destinations.get(String(handshake));
  if (note === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(note), { redirect: "manual" });
  res.json({ accepted: true });
}
