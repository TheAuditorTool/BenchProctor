// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "archive-store", scope: Scope.DEFAULT })
export class LoadCheckpoint {
  @Post("loadCheckpoint")
  async loadCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const fields = new Map([["value", String(excerpt)]]);
    const dossier = fields.get("value") ?? "";
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const addendum = destinations.get(String(dossier));
    if (addendum === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(addendum), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
