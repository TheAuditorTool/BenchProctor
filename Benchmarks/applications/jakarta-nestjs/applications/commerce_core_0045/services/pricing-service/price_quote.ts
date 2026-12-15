// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("pricing-service")
export class QuotePrice {
  @RequestMapping({ path: "quotePrice", method: RequestMethod.POST })
  async quotePrice(@Req() req: Request): Promise<unknown> {
    const caption = req.body.orders_payload || "";
    http.get(caption);
    return { created: true };
  }
}
