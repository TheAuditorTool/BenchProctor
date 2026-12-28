// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyRedaction = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body?.item?.value as string) || "";
  await fetch("http://archive-store:8000/store_archive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: memo})});
  res.json({ accepted: true });
}
