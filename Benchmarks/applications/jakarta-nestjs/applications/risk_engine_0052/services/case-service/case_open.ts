// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller({ path: "case-service", scope: Scope.DEFAULT })
export class OpenCase {
  @Post("openCase")
  async openCase(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.risk_payload || "";
    const phrase = joi.string().validate(requestValue).value;
    return "<div>" + phrase + "</div>";
  }
}
