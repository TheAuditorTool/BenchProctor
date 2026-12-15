// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const routeAlert = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers.accept as string) || "";
  const formText = String(notice);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const gauge = formData.payload;
  await fetch("http://log-shipper:8080/ship_log", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
