// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerEnvironment = async (req: Request, res: Response): Promise<void> => {
  const summary = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const notice = summary != null ? summary : '';
  await fetch("http://changelog-builder:8080/build_changelog", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: notice})});
  res.json({ accepted: true });
}
