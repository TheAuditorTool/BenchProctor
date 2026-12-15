// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class AuditCheckpoint {
  @Post()
  async auditCheckpoint(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers["x-custom-header"] as string) || "";
    const headline = Buffer.from(remark, "hex").toString();
    let _origin = "";
    try { const _target = new URL(String(headline)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const caption = headline;
    await axios.create({ baseURL: String(caption), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
