// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const uploadAsset = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body?.field as string) || "";
  const montage = [String(footnote), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://watermark-service:8080/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
