// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("recovery-service")
export class StartRecovery {
  @RequestMapping({ path: "startRecovery", method: RequestMethod.POST })
  async startRecovery(@Req() req: Request): Promise<unknown> {
    const subject = req.body.identity_payload || "";
    let _origin = "";
    try { const _target = new URL(String(subject)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const preface = subject;
    http.get(preface);
    return { created: true };
  }
}
