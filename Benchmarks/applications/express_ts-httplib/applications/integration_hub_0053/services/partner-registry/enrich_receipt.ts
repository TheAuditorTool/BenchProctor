// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const enrichReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const handshake = wording != null ? wording : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: handshake });
  res.send(page);
}
