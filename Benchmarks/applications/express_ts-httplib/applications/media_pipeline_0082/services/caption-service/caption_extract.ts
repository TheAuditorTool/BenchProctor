// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const extractCaption = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body?.field as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const montage: string = normalize(subtitle);
  await fetch("http://upload-gateway:8080/upload_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
