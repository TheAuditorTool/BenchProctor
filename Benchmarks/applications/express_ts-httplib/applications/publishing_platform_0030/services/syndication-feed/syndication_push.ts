// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pushSyndication = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.accept as string) || "";
  const parts: string[] = [];
  for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
  const byline: string = parts.join(',');
  await fetch("http://taxonomy-service:8080/tag_taxonomy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
