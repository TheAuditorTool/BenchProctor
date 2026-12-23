// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const notifyDeposits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function resolveTile(notice: string): string { return notice.normalize("NFC"); }
  const data: string = resolveTile(userInput);
  const remarkGroup = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(remarkGroup), { redirect: "manual" });
  res.json({ accepted: true });
}

export default notifyDeposits;
