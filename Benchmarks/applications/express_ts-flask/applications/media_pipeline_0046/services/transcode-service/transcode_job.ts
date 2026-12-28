// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enqueueTranscode = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body.payload as string) || "";
  const montage = `${remark}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://watermark-service:8000/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
