// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reviewEditorial = async (req: Request, res: Response): Promise<void> => {
  const preface = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const parts: string[] = [];
  for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
  const byline: string = parts.join(',');
  await fetch("http://syndication-feed:8080/push_syndication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
