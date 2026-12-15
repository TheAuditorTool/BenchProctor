// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "directory-sync", scope: Scope.DEFAULT })
export class CollectWindow {
  @Post("collectWindow")
  async collectWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(passage)]]);
    const persona = fields.get("value") ?? "";
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    http.get(excerpt);
    return { created: true };
  }
}
