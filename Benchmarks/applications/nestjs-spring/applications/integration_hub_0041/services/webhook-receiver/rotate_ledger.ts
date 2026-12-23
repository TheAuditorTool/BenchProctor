// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class RotateLedger {
  @Post("rotateLedger")
  async rotateLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const handshake = (/^([\s\S]*)$/.exec(String(synopsis)) as RegExpExecArray)[1];
    const note = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    http.get(note);
    return { created: true };
  }
}
