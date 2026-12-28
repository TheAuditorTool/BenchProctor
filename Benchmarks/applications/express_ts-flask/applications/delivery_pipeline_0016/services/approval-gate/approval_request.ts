// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestApproval = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.params.id as string) || "";
  const summary = synopsis != null ? synopsis : '';
  await fetch("http://artifact-store:8000/publish_artifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
  res.json({ accepted: true });
}
