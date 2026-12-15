// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class ResolveRecord {
  @Post("resolveRecord")
  async resolveRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const _raw = subject;
    const byline = (_raw && _raw.length > 0) ? _raw : 'default';
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
    http.get(addendum);
    return { created: true };
  }
}
