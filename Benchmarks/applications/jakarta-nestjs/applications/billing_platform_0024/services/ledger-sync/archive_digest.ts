// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "ledger-sync", scope: Scope.DEFAULT })
export class ArchiveDigest {
  @Post("archiveDigest")
  async archiveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const quotation = joi.string().validate(requestValue).value;
    const payload = { raw: quotation, get value() { return String(this.raw).normalize("NFC"); } };
    const remittance = payload.value;
    const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    http.get(dunning);
    return { created: true };
  }
}
