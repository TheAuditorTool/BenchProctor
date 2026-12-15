// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

const createVehicles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}

export default createVehicles;
