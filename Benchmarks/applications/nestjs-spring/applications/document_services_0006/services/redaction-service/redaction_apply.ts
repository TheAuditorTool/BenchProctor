// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("redaction-service")
export class ApplyRedaction {
  @Post("applyRedaction")
  async applyRedaction(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.origin as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const addendum: string = normalize(memo);
    await fetch("http://archive-store:8080/StoreArchive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
    return { created: true };
  }
}
