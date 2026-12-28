// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class FormatPolicy {
  @RequestMapping({ path: "article-api/formatPolicy", method: RequestMethod.POST })
  async formatPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const byline = (/^([\s\S]*)$/.exec(String(synopsis)) as RegExpExecArray)[1];
    await fetch(String(byline), { redirect: "manual" });
    return { created: true };
  }
}
