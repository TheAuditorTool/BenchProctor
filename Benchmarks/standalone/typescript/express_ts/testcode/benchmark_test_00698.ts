// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const splitChannels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

export default splitChannels;
