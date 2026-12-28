// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enqueueTranscode = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body.field as string) || "";
  const _raw = remark;
  const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://thumbnail-service:8000/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
