// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const uploadAsset = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const montage: string = transform(citation);
  await fetch("http://metadata-index:8080/index_metadata", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
