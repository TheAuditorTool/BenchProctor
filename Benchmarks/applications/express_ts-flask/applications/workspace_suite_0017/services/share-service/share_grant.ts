// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const grantShare = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body as string) || "";
  const text: string = String(phrase);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const footnote: string = collected.join('');
  await fetch("http://document-collab:8000/edit_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
  res.json({ accepted: true });
}
