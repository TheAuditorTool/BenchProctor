// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller({ path: "shipping-api", scope: Scope.DEFAULT })
export class RenderIndex {
  @Post("renderIndex")
  async renderIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    let parcel;
    try { parcel = JSON.parse(phrase).value || phrase; }
    catch (e) { parcel = phrase; }
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(parcel)) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + parcel, "data");
    return { created: true };
  }
}
