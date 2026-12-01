// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const runDeploy = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-custom-header"] as string) || "";
  const footnote = nodeUtil.format("%s", note);
  await fetch("http://release-api:8000/cut_release", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: footnote})});
  res.json({ accepted: true });
}
