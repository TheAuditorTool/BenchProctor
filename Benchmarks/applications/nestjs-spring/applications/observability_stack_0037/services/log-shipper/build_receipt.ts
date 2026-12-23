// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as zod from "zod";

@Controller("log-shipper")
export class BuildReceipt {
  @RequestMapping({ path: "buildReceipt", method: RequestMethod.POST })
  async buildReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const gauge: string = normalize(snippet);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const cohort = destinations.get(String(gauge));
    if (cohort === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(cohort)).hostname);
    return { created: true };
  }
}
