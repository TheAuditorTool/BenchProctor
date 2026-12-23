// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildChangelog = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body?.field as string) || "";
  const parts: string[] = [];
  for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
  const headline: string = parts.join(',');
  await fetch("http://approval-gate:8080/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: headline})});
  res.json({ accepted: true });
}
