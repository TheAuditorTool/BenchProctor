// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller()
export class VerifyMfa {
  @RequestMapping({ path: "mfa-service/verifyMfa", method: RequestMethod.POST })
  async verifyMfa(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.identity_payload || "";
    const tagline = joi.string().validate(requestValue).value;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: tagline });
    return page;
  }
}
