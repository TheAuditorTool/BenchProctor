// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("wallet-store")
export class FormatDispute {
  @Post("formatDispute")
  async formatDispute(@Req() req: Request): Promise<unknown> {
    const remark = (req.body?.field as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const remittance: string = normalize(remark);
    const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    http.get(disbursement);
    return { created: true };
  }
}
