// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller()
export class AnnotateConfig {
  @RequestMapping({ path: "escalation-service/annotateConfig", method: RequestMethod.POST })
  async annotateConfig(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const wording = (await _cache.get("user_data")) || "";
    const grievance = Buffer.from(wording, "base64").toString();
    let _origin = "";
    try { const _target = new URL(String(grievance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.create({ baseURL: String(grievance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
