// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("settlement-service")
export class RunSettlement {
  @Post("runSettlement")
  async runSettlement(@Req() req: Request): Promise<unknown> {
    const memo = (req.body as string) || "";
    const remittance = new TextDecoder("utf-8").decode(Buffer.from(memo, "utf-8"));
    await fetch("http://statement-export:8080/BuildStatement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
    return { created: true };
  }
}
