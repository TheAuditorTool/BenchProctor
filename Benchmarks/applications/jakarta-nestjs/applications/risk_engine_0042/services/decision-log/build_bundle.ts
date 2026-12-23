// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class BuildBundle {
  @Post("buildBundle")
  async buildBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const payload = { raw: notice, get value() { return String(this.raw).normalize("NFC"); } };
    const verdict = payload.value;
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
    await fetch(String(grievance), { redirect: "manual" });
    return { created: true };
  }
}
