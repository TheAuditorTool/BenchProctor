// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

const reserveDispatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((sample) => sample.trim()).join(",");
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}

export default reserveDispatches;
