// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const indexMetadata = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body?.payload as string) || "";
  const montage = `${quotation}`;
  await fetch("http://watermark-service:8080/apply_watermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
