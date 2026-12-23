// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestApproval = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.referer as string) || "";
  const summary = footnote != null ? footnote : '';
  await fetch("http://release-api:8080/cut_release", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
  res.json({ accepted: true });
}
