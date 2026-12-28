// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("ledger-sync")
export class ReconcileSummary {
  @RequestMapping({ path: "reconcileSummary/:id", method: RequestMethod.POST })
  async reconcileSummary(@Req() req: Request): Promise<unknown> {
    const phrase = (req.params.id as string) || "";
    const text: string = String(phrase);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const remittance: string = collected.join('');
    let _origin = "";
    try { const _target = new URL(String(remittance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
