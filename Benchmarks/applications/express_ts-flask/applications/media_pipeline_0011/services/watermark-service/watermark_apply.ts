// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyWatermark = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body?.payload as string) || "";
  const rendition = `${memo}`;
  await fetch("http://thumbnail-service:8000/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
