// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const estimateShipments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  res.location(String(data)).sendStatus(303); return;
}

export default estimateShipments;
