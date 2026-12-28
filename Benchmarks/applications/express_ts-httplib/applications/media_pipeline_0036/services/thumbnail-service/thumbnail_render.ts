// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const renderThumbnail = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body.payload as string) || "";
  const parts: string[] = [];
  for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
  const montage: string = parts.join(',');
  await fetch("http://upload-gateway:8080/upload_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
