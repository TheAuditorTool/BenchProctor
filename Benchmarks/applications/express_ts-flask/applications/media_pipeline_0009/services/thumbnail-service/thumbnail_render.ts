// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const renderThumbnail = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body as string) || "";
  const _raw = tagline;
  const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://watermark-service:8000/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
