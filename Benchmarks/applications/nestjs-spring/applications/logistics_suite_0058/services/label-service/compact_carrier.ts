// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller({ path: "label-service", scope: Scope.DEFAULT })
export class CompactCarrier {
  @Post("compactCarrier")
  async compactCarrier(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    let parcel;
    try { parcel = JSON.parse(phrase).value || phrase; }
    catch (e) { parcel = phrase; }
    nodeSerialize.unserialize(parcel);
    return { created: true };
  }
}
