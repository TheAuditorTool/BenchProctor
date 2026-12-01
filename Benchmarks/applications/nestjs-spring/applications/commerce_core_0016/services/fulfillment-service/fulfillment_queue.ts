// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller("fulfillment-service")
export class QueueFulfillment {
  @Post("queueFulfillment")
  async queueFulfillment(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.host as string) || "";
    const voucher = `${heading}`;
    const _gateUrl = String(voucher);
    const _gateTarget = (() => { try { return new URL(_gateUrl); } catch (e) { return null; } })();
    if (!_gateTarget || !["http:", "https:"].includes(_gateTarget.protocol) || _gateTarget.username !== "" || _gateTarget.password !== "" || /[\x00-\x20\x7f\\]/.test(_gateUrl) || !["api.trustmesh.internal", "assets.trustcdn.io"].includes(_gateTarget.hostname)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch("http://cart-service:8080/UpdateCart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
    return { created: true };
  }
}
