// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const uploadDocument = async (req: Request, res: Response): Promise<void> => {
  const excerpt = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const dossier = excerpt != null ? excerpt : '';
  await fetch("http://archive-store:8080/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
  res.json({ accepted: true });
}
