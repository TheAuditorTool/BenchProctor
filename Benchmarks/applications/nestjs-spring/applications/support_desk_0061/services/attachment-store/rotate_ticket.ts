// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller()
export class RotateTicket {
  @RequestMapping({ path: "attachment-store/rotateTicket", method: RequestMethod.POST })
  async rotateTicket(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = preface;
    const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(inquiry)) });
    return page;
  }
}
