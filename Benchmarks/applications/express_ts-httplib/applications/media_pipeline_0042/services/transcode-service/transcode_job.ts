// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enqueueTranscode = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.params.id as string) || "";
  const payload = { raw: remark, get value() { return String(this.raw).normalize("NFC"); } };
  const rendition = payload.value;
  await fetch("http://thumbnail-service:8080/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
