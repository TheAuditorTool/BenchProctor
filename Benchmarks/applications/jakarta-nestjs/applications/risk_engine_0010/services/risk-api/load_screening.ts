// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller()
export class LoadScreening {
  @RequestMapping({ path: "risk-api/loadScreening", method: RequestMethod.POST })
  async loadScreening(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const passage = joi.string().validate(requestValue).value;
    if (!/^(asc|desc|name|created)$/.test(String(passage))) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: passage });
    return page;
  }
}
