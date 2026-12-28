// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runConversion = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const addendum: string = transform(wording);
  await fetch("http://archive-store:8080/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ accepted: true });
}
