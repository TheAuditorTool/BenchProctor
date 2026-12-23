// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const validateSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  const backorder = paragraph != null ? paragraph : '';
  nodeSerialize.unserialize(backorder);
  res.json({ accepted: true });
}
