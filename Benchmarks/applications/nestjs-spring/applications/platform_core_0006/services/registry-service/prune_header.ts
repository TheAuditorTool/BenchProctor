// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller({ path: "registry-service", scope: Scope.DEFAULT })
export class PruneHeader {
  @Post("pruneHeader")
  async pruneHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const handshake = [String(transcript), ""].filter((item) => item.length > 0)[0] ?? "";
    await fetch(String(handshake), { redirect: "manual" });
    return { created: true };
  }
}
