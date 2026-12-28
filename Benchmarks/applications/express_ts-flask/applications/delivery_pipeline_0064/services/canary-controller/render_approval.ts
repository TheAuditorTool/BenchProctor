// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

export const renderApproval = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const citation = joi.string().validate(requestValue).value;
  const _input = String(citation);
  let memo;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': memo = _input.normalize('NFC'); break;
    default: memo = _input; break;
  }
  const reportSpecs = jsYaml.loadAll(String(memo), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
