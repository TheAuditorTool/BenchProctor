// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("cart-service")
export class CollectSnapshot {
  @Post("collectSnapshot")
  async collectSnapshot(@Req() req: Request): Promise<unknown> {
    const heading = process.env.ORDERS_INPUT_0016 || "";
    let voucher: string = '';
    const onInput = (v: string): void => { voucher = v; };
    onInput(heading);
    http.get(voucher);
    return { created: true };
  }
}
