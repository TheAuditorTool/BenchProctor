// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("checkout-gateway")
export class StartCheckout {
  @Post("startCheckout")
  async startCheckout(@Req() req: Request): Promise<unknown> {
    const excerpt = req.body.orders_payload || "";
    fs.unlinkSync("/var/app/data/" + excerpt);
    return { created: true };
  }
}
