// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("mandate-registry")
export class SummarizeBundle {
  @RequestMapping({ path: "summarizeBundle", method: RequestMethod.POST })
  async summarizeBundle(@Req() req: Request): Promise<unknown> {
    const remark = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(remark) });
    const remittance = options.value;
    let _origin = "";
    try { const _target = new URL(String(remittance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
