// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller({ path: "canary-controller", scope: Scope.DEFAULT })
export class PublishBundle {
  @Post("publishBundle")
  async publishBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const subject = decodeURIComponent(memo);
    const summary = subject.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: summary });
    return page;
  }
}
