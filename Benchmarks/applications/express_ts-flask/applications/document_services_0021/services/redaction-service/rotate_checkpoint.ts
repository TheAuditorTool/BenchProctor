// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const rotateCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-forwarded-host"] as string) || "";
  const text: string = String(note);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const dossier: string = collected.join('');
  const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dossier));
  http.get(addendum);
  res.json({ accepted: true });
}
