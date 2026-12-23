// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller({ path: "subscription-store", scope: Scope.DEFAULT })
export class NormalizeReceipt {
  @Post("normalizeReceipt/:id")
  async normalizeReceipt(@Req() req: Request): Promise<unknown> {
    const tagline = (req.params.id as string) || "";
    const transform = (v: string): string => v.trim();
    const bulletin: string = transform(tagline);
    http.get(bulletin);
    return { created: true };
  }
}
