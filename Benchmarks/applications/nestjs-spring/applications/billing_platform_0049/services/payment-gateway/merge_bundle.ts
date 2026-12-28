// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("payment-gateway")
export class MergeBundle {
  @Post("mergeBundle")
  async mergeBundle(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers["x-custom-header"] as string) || "";
    const _mod = await import("./shared.mjs");
    const dunning: string = _mod.passthrough(citation);
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dunning));
    http.get(remittance);
    return { created: true };
  }
}
