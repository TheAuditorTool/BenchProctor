// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const extractCaption = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(subject).split(',')) { parts.push(token); }
  const rendition: string = parts.join(',');
  await fetch("http://thumbnail-service:8000/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
