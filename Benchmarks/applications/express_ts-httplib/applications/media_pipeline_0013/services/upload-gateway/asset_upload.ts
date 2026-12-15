// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const uploadAsset = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["x-custom-header"] as string) || "";
  const fields = new Map([["value", String(synopsis)]]);
  const montage = fields.get("value") ?? "";
  await fetch("http://metadata-index:8080/index_metadata", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
