// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "case-service", scope: Scope.DEFAULT })
export class PruneCheckpoint {
  @Post("pruneCheckpoint")
  async pruneCheckpoint(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["x-forwarded-host"] as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(memo) });
    const verdict = options.value;
    let _origin = "";
    try { const _target = new URL(String(verdict)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const outbound = { method: "get", url: String(verdict), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
