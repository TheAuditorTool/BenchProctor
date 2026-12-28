// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class MergeSummary {
  @Post()
  async mergeSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const remark = joi.string().validate(requestValue).value;
    let montage;
    try { montage = JSON.parse(remark).value || remark; }
    catch (e) { montage = remark; }
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    await fetch(String(rendition), { redirect: "manual" });
    return { created: true };
  }
}
