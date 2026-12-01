// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("cart-service")
export class PublishOrder {
  @Post("publishOrder")
  async publishOrder(@Req() req: Request): Promise<unknown> {
    const remark = ((req as any).files?.[0]?.originalname as string) || "";
    let _host = "";
    try { _host = new URL(String(remark)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const backorder = remark;
    http.get(backorder);
    return { created: true };
  }
}
