// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller("approval-gate")
export class VerifyReport {
  @RequestMapping({ path: "verifyReport", method: RequestMethod.POST })
  async verifyReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(headline).split("\n").forEach(collect);
    const blurb: string = lines.join("\n");
    const notice = shared.renderMarkdown(blurb);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(notice)) });
    return page;
  }
}
