// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("supplier-feed")
export class ArchiveSchedule {
  @RequestMapping({ path: "archiveSchedule", method: RequestMethod.POST })
  async archiveSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(preface));
    const backorder = chunks.join("");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const restock = destinations.get(String(backorder));
    if (restock === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(restock), { redirect: "manual" });
    return { created: true };
  }
}
