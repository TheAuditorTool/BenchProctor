// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class SummarizeTenant {
  @RequestMapping({ path: "feature-flags/summarizeTenant", method: RequestMethod.POST })
  async summarizeTenant(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const note = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const persona: string = transform(note);
    const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
