// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("mfa-service")
export class SummarizeBatch {
  @RequestMapping({ path: "summarizeBatch", method: RequestMethod.POST })
  async summarizeBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(excerpt).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    let _origin = "";
    try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    const wording = persona;
    await axios.create({ baseURL: String(wording), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
