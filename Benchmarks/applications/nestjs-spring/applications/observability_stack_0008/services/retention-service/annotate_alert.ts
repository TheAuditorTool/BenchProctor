// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import axios from "axios";

@Controller("retention-service")
export class AnnotateAlert {
  @Post("annotateAlert")
  async annotateAlert(@Req() req: Request): Promise<unknown> {
    const preface = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const gauge = nodeUtil.format("%s", preface);
    const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(gauge));
    await axios.create({ baseURL: String(cohort), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
