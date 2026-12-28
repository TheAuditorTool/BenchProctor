// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pushSyndication = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["x-custom-header"] as string) || "";
  const fields = new Map([["value", String(transcript)]]);
  const byline = fields.get("value") ?? "";
  await fetch("http://taxonomy-service:8000/tag_taxonomy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
