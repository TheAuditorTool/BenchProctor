// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("pricing-service")
export class AnnotateConfig {
  @RequestMapping({ path: "annotateConfig", method: RequestMethod.POST })
  async annotateConfig(@Req() req: Request): Promise<unknown> {
    const heading = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const parts: string[] = [];
    for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
    const backorder: string = parts.join(',');
    const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
    await fetch(String(voucher), { redirect: "manual" });
    return { created: true };
  }
}
