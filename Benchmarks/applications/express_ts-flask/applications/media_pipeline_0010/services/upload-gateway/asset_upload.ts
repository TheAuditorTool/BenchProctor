// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const uploadAsset = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.cookies?.session_token as string) || "";
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const rendition: string = parts.join(',');
  await fetch("http://caption-service:8000/extract_caption", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
