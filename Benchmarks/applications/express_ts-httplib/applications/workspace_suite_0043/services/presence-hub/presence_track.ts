// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const trackPresence = async (req: Request, res: Response): Promise<void> => {
  const note = (req.query.id as string) || "";
  const transform = (v: string): string => v.trim();
  const footnote: string = transform(note);
  await fetch("http://document-collab:8080/edit_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
  res.json({ accepted: true });
}
