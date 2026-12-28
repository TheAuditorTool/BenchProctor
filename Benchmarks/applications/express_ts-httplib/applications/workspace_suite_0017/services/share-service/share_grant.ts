// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const grantShare = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["x-custom-header"] as string) || "";
  const payload = { raw: phrase, get value() { return String(this.raw).normalize("NFC"); } };
  const footnote = payload.value;
  await fetch("http://document-collab:8080/edit_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
  res.json({ accepted: true });
}
