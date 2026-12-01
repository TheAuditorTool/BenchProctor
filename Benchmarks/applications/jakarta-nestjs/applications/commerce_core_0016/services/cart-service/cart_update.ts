// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("cart-service")
export class UpdateCart {
  @Post("updateCart")
  async updateCart(@Req() req: Request): Promise<unknown> {
    const transcript = req.body.orders_payload || "";
    const fileContent = fs.readFileSync("/var/app/data/" + transcript, "utf8");
    return fileContent;
  }
}
