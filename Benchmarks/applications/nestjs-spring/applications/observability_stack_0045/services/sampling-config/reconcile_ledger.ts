// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller()
export class ReconcileLedger {
  @RequestMapping({ path: "sampling-config/reconcileLedger", method: RequestMethod.POST })
  async reconcileLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const cohort: string = normalize(heading);
    const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
    http.get(gauge);
    return { created: true };
  }
}
