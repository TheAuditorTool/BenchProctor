// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller({ path: "mandate-registry", scope: Scope.DEFAULT })
export class BuildDigest {
  @Post("buildDigest")
  async buildDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: headline });
    return page;
  }
}
