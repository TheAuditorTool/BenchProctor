// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller()
export class RunConversion {
  @RequestMapping({ path: "convert-service/runConversion", method: RequestMethod.POST })
  async runConversion(@Req() req: Request): Promise<unknown> {
    const heading = req.body.documents_payload || "";
    let _origin = "";
    try { const _target = new URL(String(heading)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const dossier = heading;
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(dossier)).hostname, () => probe.close());
    return { created: true };
  }
}
