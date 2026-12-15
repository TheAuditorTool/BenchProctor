// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishArtifact = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.query.id as string) || "";
  const citation = String(synopsis).split(/[ \t]+/).join(" ");
  await fetch("http://deploy-service:8080/run_deploy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: citation})});
  res.json({ accepted: true });
}
