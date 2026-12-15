// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("decision-log")
export class ResolveIndex {
  @Post("resolveIndex")
  async resolveIndex(@Req() req: Request): Promise<unknown> {
    const heading = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const formText = String(heading);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const grievance = formData.payload;
    const _record = JSON.parse(grievance);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
