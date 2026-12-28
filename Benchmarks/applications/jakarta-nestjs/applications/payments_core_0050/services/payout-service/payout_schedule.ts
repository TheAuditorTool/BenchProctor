// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class SchedulePayout {
  @Post("schedulePayout")
  async schedulePayout(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const remittance = joi.string().validate(requestValue).value;
    http.get(remittance);
    return { created: true };
  }
}
