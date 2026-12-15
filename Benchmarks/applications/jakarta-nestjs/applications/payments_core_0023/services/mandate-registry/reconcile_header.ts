// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "mandate-registry", scope: Scope.DEFAULT })
export class ReconcileHeader {
  @Post("reconcileHeader")
  async reconcileHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(headline);
    const disbursement: string = _carrier.value;
    const ledger = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(disbursement));
    const outbound = { method: "get", url: String(ledger), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
