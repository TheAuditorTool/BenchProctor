// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestApproval = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body.field as string) || "";
  const formText = String(synopsis);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const summary = formData.payload;
  await fetch("http://artifact-store:8080/publish_artifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
  res.json({ accepted: true });
}
