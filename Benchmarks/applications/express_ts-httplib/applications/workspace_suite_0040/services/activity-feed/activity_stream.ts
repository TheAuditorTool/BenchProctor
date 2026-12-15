// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const streamActivity = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.field as string) || "";
  const note = [String(snippet), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://template-store:8080/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: note})});
  res.json({ accepted: true });
}
