// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller("order-history")
export class CollectConfig {
  @Post("collectConfig")
  async collectConfig(@Req() req: Request): Promise<unknown> {
    const paragraph = process.env.ORDERS_INPUT_0009 || "";
    const backorder = nodeUtil.format("%s", paragraph);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const voucher = backorder;
    fs.writeFileSync("/var/uploads/" + voucher, "data");
    return { created: true };
  }
}
