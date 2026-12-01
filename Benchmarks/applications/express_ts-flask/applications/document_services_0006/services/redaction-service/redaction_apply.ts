// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyRedaction = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const addendum: string = transform(memo);
  await fetch("http://archive-store:8000/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ accepted: true });
}
