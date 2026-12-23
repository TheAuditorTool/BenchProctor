// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const fetchTenant = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(summary) });
  const handshake = options.value;
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
