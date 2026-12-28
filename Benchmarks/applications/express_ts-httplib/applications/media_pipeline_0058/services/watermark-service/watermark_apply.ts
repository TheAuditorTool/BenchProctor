// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyWatermark = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.accept as string) || "";
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
  const rendition: string = parts.join(',');
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://thumbnail-service:8080/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
