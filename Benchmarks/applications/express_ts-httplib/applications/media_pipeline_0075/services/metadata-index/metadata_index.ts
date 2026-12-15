// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const indexMetadata = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-forwarded-host"] as string) || "";
  const montage = remark != null ? remark : '';
  await fetch("http://cdn-purge:8080/purge_cdn", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
