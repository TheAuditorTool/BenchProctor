// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestApproval = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-custom-header"] as string) || "";
  const transcript = remark != null ? remark : '';
  await fetch("http://release-api:8080/cut_release", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: transcript})});
  res.json({ accepted: true });
}
