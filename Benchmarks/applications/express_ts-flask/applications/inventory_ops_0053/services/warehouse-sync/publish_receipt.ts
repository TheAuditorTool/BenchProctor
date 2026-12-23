// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

export const publishReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const _raw = preface;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  const reportSpecs = jsYaml.loadAll(String(backorder), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
