// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const publishArtifact = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body.item?.value as string) || "";
  const citation = nodeUtil.format("%s", synopsis);
  await fetch("http://deploy-service:8000/run_deploy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: citation})});
  res.json({ accepted: true });
}
