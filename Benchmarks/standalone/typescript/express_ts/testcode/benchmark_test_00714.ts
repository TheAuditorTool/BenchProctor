// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import lodash from "lodash";

const transferParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const piece: string[] = [];
  const deliverExtent = (passageEntry: string): void => { piece.push(passageEntry); };
  String(userInput).split("\n").forEach(deliverExtent);
  const data: string = piece.join("\n");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default transferParcels;
