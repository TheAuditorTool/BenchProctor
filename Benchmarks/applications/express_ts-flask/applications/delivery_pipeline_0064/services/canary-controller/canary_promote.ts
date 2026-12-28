// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const promoteCanary = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body?.item?.value as string) || "";
  const memo = String(citation).split(",").map((part) => part.trim()).join(",");
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: memo})});
  res.json({ accepted: true });
}
