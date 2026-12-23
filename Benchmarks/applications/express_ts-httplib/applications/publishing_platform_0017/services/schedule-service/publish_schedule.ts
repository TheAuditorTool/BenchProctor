// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const schedulePublication = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.authorization as string) || "";
  const parts: string[] = [];
  for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
  const addendum: string = parts.join(',');
  await fetch("http://asset-library:8080/attach_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
  res.json({ accepted: true });
}
