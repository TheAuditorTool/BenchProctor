// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("taxonomy-service")
export class CompactSchedule {
  @Post("compactSchedule")
  async compactSchedule(@Req() req: Request): Promise<unknown> {
    const subject = (req.body.field as string) || "";
    const byline = [String(subject), ""].filter((item) => item.length > 0)[0] ?? "";
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
    http.get(addendum);
    return { created: true };
  }
}
