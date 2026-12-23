// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyRedaction = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-custom-header"] as string) || "";
  const _raw = note;
  const dossier = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://archive-store:8080/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
  res.json({ accepted: true });
}
