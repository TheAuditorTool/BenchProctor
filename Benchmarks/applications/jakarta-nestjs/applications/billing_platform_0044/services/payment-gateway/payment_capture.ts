// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller("payment-gateway")
export class CapturePayment {
  @RequestMapping({ path: "capturePayment", method: RequestMethod.POST })
  async capturePayment(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.billing_payload || "";
    const arrears = joi.string().validate(requestValue).value;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: arrears });
    return page;
  }
}
