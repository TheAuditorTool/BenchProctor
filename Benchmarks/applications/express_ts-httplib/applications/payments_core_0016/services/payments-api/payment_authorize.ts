// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const authorizePayment = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.item?.value as string) || "";
  let remittance;
  try { remittance = JSON.parse(passage).value || passage; }
  catch (e) { remittance = passage; }
  await fetch("http://mandate-registry:8080/register_mandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ accepted: true });
}
