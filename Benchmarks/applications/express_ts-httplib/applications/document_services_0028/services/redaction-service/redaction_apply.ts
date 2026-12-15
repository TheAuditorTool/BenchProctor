// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyRedaction = async (req: Request, res: Response): Promise<void> => {
  const note = (req.query.id as string) || "";
  const parts: string[] = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const addendum: string = parts.join(',');
  await fetch("http://convert-service:8080/run_conversion", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ accepted: true });
}
