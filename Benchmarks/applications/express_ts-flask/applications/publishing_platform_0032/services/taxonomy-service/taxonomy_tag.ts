// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const tagTaxonomy = async (req: Request, res: Response): Promise<void> => {
  const subject = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const parts: string[] = [];
  for (const token of String(subject).split(',')) { if (token !== '') { parts.push(token); } }
  const byline: string = parts.join(',');
  await fetch("http://asset-library:8000/attach_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
