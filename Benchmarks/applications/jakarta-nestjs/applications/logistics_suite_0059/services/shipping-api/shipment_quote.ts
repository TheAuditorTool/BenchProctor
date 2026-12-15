// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller()
export class QuoteShipment {
  @Post()
  async quoteShipment(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.shipping_payload || "";
    const notice = joi.string().validate(requestValue).value;
    http.get(notice);
    return { created: true };
  }
}
