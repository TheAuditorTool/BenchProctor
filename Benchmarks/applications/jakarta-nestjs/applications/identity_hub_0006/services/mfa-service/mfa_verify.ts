// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller("mfa-service")
export class VerifyMfa {
  @RequestMapping({ path: "verifyMfa", method: RequestMethod.POST })
  async verifyMfa(@Req() req: Request): Promise<unknown> {
    const remark = req.body.identity_payload || "";
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remark });
    return page;
  }
}
