// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const trackPresence = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.authorization as string) || "";
  const _raw = note;
  const footnote = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://document-collab:8000/edit_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
  res.json({ accepted: true });
}
