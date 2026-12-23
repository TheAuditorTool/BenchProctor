// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const inviteMember = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const summary = String(note).split(/[ \t]+/).join(" ");
  await fetch("http://template-store:8000/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: summary})});
  res.json({ accepted: true });
}
