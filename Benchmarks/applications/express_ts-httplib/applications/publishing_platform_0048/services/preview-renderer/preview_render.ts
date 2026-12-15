// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const renderPreview = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["x-custom-header"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const addendum: string = normalize(phrase);
  await fetch("http://editorial-workflow:8080/review_editorial", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
  res.json({ accepted: true });
}
