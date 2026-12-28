// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("ledger-sync")
export class CompactSnapshot {
  @RequestMapping({ path: "compactSnapshot/:id", method: RequestMethod.POST })
  async compactSnapshot(@Req() req: Request): Promise<unknown> {
    const phrase = (req.params.id as string) || "";
    const text: string = String(phrase);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const remittance: string = collected.join('');
    await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
