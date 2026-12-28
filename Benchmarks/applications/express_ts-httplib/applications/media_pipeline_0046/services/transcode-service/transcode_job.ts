// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enqueueTranscode = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.accept as string) || "";
  const transform = (v: string): string => v.trim();
  const montage: string = transform(remark);
  await fetch("http://watermark-service:8080/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
