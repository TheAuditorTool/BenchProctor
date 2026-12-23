// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class FetchSummary {
  @RequestMapping({ path: "knowledge-index/fetchSummary", method: RequestMethod.POST })
  async fetchSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const reportSpecs = jsYaml.loadAll(String(preface), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
