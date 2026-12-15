// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("allocation-service")
export class RenderRoster {
  @Post("renderRoster")
  async renderRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const _input = String(notice);
    let backorder;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': backorder = _input.normalize('NFC'); break;
      default: backorder = _input; break;
    }
    let _origin = "";
    try { const _target = new URL(String(backorder)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const restock = backorder;
    await axios.create({ baseURL: String(restock), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
