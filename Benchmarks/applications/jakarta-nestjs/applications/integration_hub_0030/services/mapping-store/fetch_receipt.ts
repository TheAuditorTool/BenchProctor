// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("mapping-store")
export class FetchReceipt {
  @RequestMapping({ path: "fetchReceipt", method: RequestMethod.POST })
  async fetchReceipt(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    (globalThis as any).currentInput = phrase;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const handshake: string = readCurrentInput();
    const paragraph = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    await fetch(String(paragraph), { redirect: "manual" });
    return { created: true };
  }
}
