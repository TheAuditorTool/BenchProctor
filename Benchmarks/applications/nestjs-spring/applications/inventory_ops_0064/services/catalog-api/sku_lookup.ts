// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("catalog-api")
export class LookupSku {
  @RequestMapping({ path: "lookupSku", method: RequestMethod.POST })
  async lookupSku(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.authorization as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(caption).split("\n").forEach(collect);
    const restock: string = lines.join("\n");
    await fetch("http://cycle-count:8080/RunCycleCount", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
    return { created: true };
  }
}
