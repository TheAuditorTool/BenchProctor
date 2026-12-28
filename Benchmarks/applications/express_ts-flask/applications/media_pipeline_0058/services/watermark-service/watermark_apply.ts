// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyWatermark = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body as string) || "";
  const text: string = String(memo);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const rendition: string = collected.join('');
  await fetch("http://thumbnail-service:8000/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
