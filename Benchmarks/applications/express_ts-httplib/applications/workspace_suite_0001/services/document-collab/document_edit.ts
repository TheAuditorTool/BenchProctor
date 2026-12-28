// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const editDocument = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.query.id as string) || "";
  const heading = [String(passage), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://template-store:8080/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: heading})});
  res.json({ accepted: true });
}
