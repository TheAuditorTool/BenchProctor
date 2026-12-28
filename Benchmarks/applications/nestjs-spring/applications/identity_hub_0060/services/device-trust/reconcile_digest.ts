// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("device-trust")
export class ReconcileDigest {
  @RequestMapping({ path: "reconcileDigest", method: RequestMethod.POST })
  async reconcileDigest(@Req() req: Request): Promise<unknown> {
    const paragraph = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const persona = (/^([\s\S]*)$/.exec(String(paragraph)) as RegExpExecArray)[1];
    const _record = JSON.parse(persona);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
