// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "feature-flags", scope: Scope.DEFAULT })
export class VerifySchedule {
  @Post("verifySchedule")
  async verifySchedule(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers.authorization as string) || "";
    const formText = String(blurb);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const handshake = formData.payload;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const persona = destinations.get(String(handshake));
    if (persona === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(persona), { redirect: "manual" });
    return { created: true };
  }
}
