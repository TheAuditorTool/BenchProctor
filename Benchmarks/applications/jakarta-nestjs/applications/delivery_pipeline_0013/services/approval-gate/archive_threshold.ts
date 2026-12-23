// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as zod from "zod";

@Controller("approval-gate")
export class ArchiveThreshold {
  @Post("archiveThreshold")
  async archiveThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const subject = String(caption).split(",").map((part) => part.trim()).join(",");
    let _origin = "";
    try { const _target = new URL(String(subject)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    net.connect(80, new URL(String(subject)).hostname);
    return { created: true };
  }
}
