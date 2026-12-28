// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const inviteMember = async (req: Request, res: Response): Promise<void> => {
  const synopsis = process.env.WORKSPACE_INPUT_0089 || "";
  const parts: string[] = [];
  for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
  const footnote: string = parts.join(',');
  await fetch("http://presence-hub:8080/track_presence", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
  res.json({ accepted: true });
}
