// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const extractCaption = async (req: Request, res: Response): Promise<void> => {
  const subject = ((req as any).files?.[0]?.originalname as string) || "";
  const _raw = subject;
  const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://thumbnail-service:8080/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
