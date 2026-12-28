// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller("statement-export")
export class AnnotateSummary {
  @RequestMapping({ path: "annotateSummary", method: RequestMethod.POST })
  async annotateSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const _raw = memo;
    const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
    const reportSpecs = jsYaml.loadAll(String(remittance), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
