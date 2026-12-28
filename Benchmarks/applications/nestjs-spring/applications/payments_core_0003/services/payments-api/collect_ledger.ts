// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as zod from "zod";

@Controller("payments-api")
export class CollectLedger {
  @RequestMapping({ path: "collectLedger/:id", method: RequestMethod.POST })
  async collectLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: notice, get value() { return String(this.raw).normalize("NFC"); } };
    const remittance = payload.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const ledger = destinations.get(String(remittance));
    if (ledger === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(ledger)).hostname);
    return { created: true };
  }
}
