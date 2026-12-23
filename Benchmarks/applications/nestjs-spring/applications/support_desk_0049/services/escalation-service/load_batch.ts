// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class LoadBatch {
  @Post()
  async loadBatch(@Req() req: Request): Promise<unknown> {
    const passage = (req.body.multipart_field as string) || "";
    const _input = String(passage);
    let inquiry;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': inquiry = _input.normalize('NFC'); break;
      default: inquiry = _input; break;
    }
    let _origin = "";
    try { const _target = new URL(String(inquiry)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await fetch(String(inquiry), { redirect: "manual" });
    return { created: true };
  }
}
