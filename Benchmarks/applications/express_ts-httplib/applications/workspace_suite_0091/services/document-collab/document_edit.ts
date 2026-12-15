// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const editDocument = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.referer as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const heading: string = normalize(note);
  await fetch("http://share-service:8080/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: heading})});
  res.json({ accepted: true });
}
