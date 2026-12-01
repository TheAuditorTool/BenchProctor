// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("catalog-api")
export class MergeBundle {
  @Post("mergeBundle")
  async mergeBundle(@Req() req: Request): Promise<unknown> {
    const citation = (req.body?.variables?.input as string) || "";
    const pending: string[] = String(citation).split(',');
    const collected: string[] = [];
    while (pending.length) { collected.push(pending.shift() ?? ""); }
    const backorder: string = collected.join(',');
    let _host = "";
    try { _host = new URL(String(backorder)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const restock = backorder;
    net.connect(80, new URL(String(restock)).hostname);
    return { created: true };
  }
}
