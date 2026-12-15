// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller()
export class RunReconciliation {
  @RequestMapping({ path: "reconcile-service/runReconciliation", method: RequestMethod.POST })
  async runReconciliation(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const disbursement = joi.string().validate(requestValue).value;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: disbursement });
    return page;
  }
}
