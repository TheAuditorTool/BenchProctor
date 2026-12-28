// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller("dispute-service")
export class ResolveReceipt {
  @RequestMapping({ path: "resolveReceipt", method: RequestMethod.POST })
  async resolveReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const ledger = wording != null ? wording : '';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(ledger)) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: ledger });
    return page;
  }
}
