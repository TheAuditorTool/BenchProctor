// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const renderSnapshot = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _raw = snippet;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const rendition = destinations.get(String(montage));
  if (rendition === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(rendition), { redirect: "manual" });
  res.json({ accepted: true });
}
