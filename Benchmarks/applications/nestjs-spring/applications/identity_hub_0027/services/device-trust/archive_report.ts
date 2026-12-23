// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class ArchiveReport {
  @RequestMapping({ path: "device-trust/archiveReport", method: RequestMethod.POST })
  async archiveReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const persona: string = transform(subtitle);
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await fetch(String(excerpt), { redirect: "manual" });
    return { created: true };
  }
}
