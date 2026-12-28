// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller("attachment-store")
export class AuditSnapshot {
  @Post("auditSnapshot")
  async auditSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const note = joi.string().validate(requestValue).value;
    const [grievance] = String(note).split(',');
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(grievance)) });
    return page;
  }
}
