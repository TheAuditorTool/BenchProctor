// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const settleVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = tile.value;
  const sectionItem = JSON.parse(data);
  nodeSerialize.serialize(sectionItem);
  res.json({ accepted: true });
}
