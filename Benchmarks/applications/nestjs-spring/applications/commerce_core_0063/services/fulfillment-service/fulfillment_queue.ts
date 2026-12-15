// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class QueueFulfillment {
  @RequestMapping({ path: "fulfillment-service/queueFulfillment", method: RequestMethod.POST })
  async queueFulfillment(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body as string) || "";
    const voucher = String(snippet).split(/[ \t]+/).join(" ");
    const _gateUrl = String(voucher);
    let _gateOrigin = "";
    try { const _gateTarget = new URL(_gateUrl); if (_gateTarget.username === "" && _gateTarget.password === "") { _gateOrigin = _gateTarget.protocol + "//" + _gateTarget.hostname + ":" + (_gateTarget.port || (_gateTarget.protocol === "https:" ? "443" : "80")); } } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (/[\x00-\x20\x7f\\]/.test(_gateUrl) || !/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_gateOrigin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch("http://cart-service:8080/UpdateCart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
    return { created: true };
  }
}
