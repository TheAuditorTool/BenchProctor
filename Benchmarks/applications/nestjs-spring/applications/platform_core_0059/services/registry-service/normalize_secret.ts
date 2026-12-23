// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class NormalizeSecret {
  @RequestMapping({ path: "registry-service/normalizeSecret", method: RequestMethod.POST })
  async normalizeSecret(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
