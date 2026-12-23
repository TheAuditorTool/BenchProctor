// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestSignature = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.query.id as string) || "";
  const _raw = phrase;
  const dossier = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://document-api:8080/upload_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
  res.json({ accepted: true });
}
