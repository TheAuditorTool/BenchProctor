// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const validateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const _raw = excerpt;
  const summary = (_raw && _raw.length > 0) ? _raw : 'default';
  const _record = JSON.parse(summary);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
