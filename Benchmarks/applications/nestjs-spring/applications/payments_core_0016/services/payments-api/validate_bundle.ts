// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "payments-api", scope: Scope.DEFAULT })
export class ValidateBundle {
  @Post("validateBundle/:id")
  async validateBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    let remittance;
    try { remittance = JSON.parse(passage).value || passage; }
    catch (e) { remittance = passage; }
    const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    const outbound = { method: "get", url: String(disbursement), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
