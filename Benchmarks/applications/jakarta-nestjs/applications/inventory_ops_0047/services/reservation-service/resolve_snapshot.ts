// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller()
export class ResolveSnapshot {
  @RequestMapping({ path: "reservation-service/resolveSnapshot", method: RequestMethod.POST })
  async resolveSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(blurb).split("\n").forEach(collect);
    const restock: string = lines.join("\n");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const backorder = destinations.get(String(restock));
    if (backorder === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(backorder);
    return { created: true };
  }
}
