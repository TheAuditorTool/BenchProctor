// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller({ path: "settlement-service", scope: Scope.DEFAULT })
export class ArchiveDigest {
  @Post("archiveDigest/:id")
  async archiveDigest(@Req() req: Request): Promise<unknown> {
    const caption = (req.params.id as string) || "";
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(caption);
    const remittance: string = _carrier.value;
    let _origin = "";
    try { const _target = new URL(String(remittance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const dunning = remittance;
    http.get(dunning);
    return { created: true };
  }
}
