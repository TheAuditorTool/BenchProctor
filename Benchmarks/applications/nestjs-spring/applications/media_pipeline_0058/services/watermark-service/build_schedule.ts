// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class BuildSchedule {
  @RequestMapping({ path: "watermark-service/buildSchedule", method: RequestMethod.POST })
  async buildSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const rendition = String(memo).replace(/\u0000/g, "");
    const reportSpec = jsYaml.load(String(rendition), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
