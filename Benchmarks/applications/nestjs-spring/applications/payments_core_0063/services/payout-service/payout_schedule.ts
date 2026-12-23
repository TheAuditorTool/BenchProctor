// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SchedulePayout {
  @Post()
  async schedulePayout(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.accept as string) || "";
    const text: string = String(transcript);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const ledger: string = collected.join('');
    await fetch("http://fx-service:8080/ConvertFx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
    return { created: true };
  }
}
