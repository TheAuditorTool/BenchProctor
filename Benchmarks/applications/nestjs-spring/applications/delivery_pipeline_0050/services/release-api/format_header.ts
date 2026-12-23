// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller("release-api")
export class FormatHeader {
  @RequestMapping({ path: "formatHeader", method: RequestMethod.POST })
  async formatHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
    const blurb: string = parts.join(',');
    const notice = blurb.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + notice + "</div>";
  }
}
