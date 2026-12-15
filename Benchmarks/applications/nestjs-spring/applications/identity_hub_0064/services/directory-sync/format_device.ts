// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "directory-sync", scope: Scope.DEFAULT })
export class FormatDevice {
  @Post("formatDevice")
  async formatDevice(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const persona: string = await new Promise<string>((resolve) => setImmediate(resolve, String(passage)));
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    http.get(excerpt);
    return { created: true };
  }
}
