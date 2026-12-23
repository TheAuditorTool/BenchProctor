// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const cutRelease = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-forwarded-for"] as string) || "";
  const text: string = String(headline);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const blurb: string = collected.join('');
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: blurb})});
  res.json({ accepted: true });
}
