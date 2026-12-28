// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const storeArchive = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["user-agent"] as string) || "";
  const parts: string[] = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const dossier: string = parts.join(',');
  await fetch("http://document-api:8080/upload_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
  res.json({ accepted: true });
}
