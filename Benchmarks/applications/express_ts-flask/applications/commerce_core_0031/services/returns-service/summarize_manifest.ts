// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const summarizeManifest = async (req: Request, res: Response): Promise<void> => {
  const remark = ((req.body.variables?.input) as string) || "";
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  const reportSpec = jsYaml.load(String(voucher), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
