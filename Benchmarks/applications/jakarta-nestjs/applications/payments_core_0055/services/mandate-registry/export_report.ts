// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller("mandate-registry")
export class ExportReport {
  @RequestMapping({ path: "exportReport", method: RequestMethod.POST })
  async exportReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
    const remittance: string = parts.join(',');
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: remittance });
    return page;
  }
}
