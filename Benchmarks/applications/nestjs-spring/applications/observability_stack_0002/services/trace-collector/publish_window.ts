// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller()
export class PublishWindow {
  @Post()
  async publishWindow(@Req() req: Request): Promise<unknown> {
    const headline = (req.body.multipart_field as string) || "";
    const cohort = decodeURIComponent(headline);
    const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
    http.get(gauge);
    return { created: true };
  }
}
