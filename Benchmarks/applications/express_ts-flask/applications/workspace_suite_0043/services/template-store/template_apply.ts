// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyTemplate = async (req: Request, res: Response): Promise<void> => {
  const note = (req.query.id as string) || "";
  const footnote = String(note).split(/[ \t]+/).join(" ");
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://presence-hub:8000/track_presence", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
  res.json({ accepted: true });
}
