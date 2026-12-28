// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class ValidateHeader {
  @Post("validateHeader")
  async validateHeader(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.referer as string) || "";
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: notice });
    return page;
  }
}
