// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const renderThumbnail = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["x-forwarded-host"] as string) || "";
  const [montage] = String(snippet).split(',');
  await fetch("http://metadata-index:8080/index_metadata", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
