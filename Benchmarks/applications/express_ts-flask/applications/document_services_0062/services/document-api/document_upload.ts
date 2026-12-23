// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const uploadDocument = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers.accept as string) || "";
  const tokens = String(excerpt).split(',').filter((t) => t.length > 0);
  const dossier = tokens.join(' ');
  await fetch("http://archive-store:8000/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
  res.json({ accepted: true });
}
