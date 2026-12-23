// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class FormatSnapshot {
  @Post("formatSnapshot")
  async formatSnapshot(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["x-custom-header"] as string) || "";
    const remittance: string = String(phrase).split("\n").reduce(function onInput(text: string, line: string, index: number): string { return index === 0 ? line : text + "\n" + line; }, "");
    const ledger = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    await fetch(String(ledger), { redirect: "manual" });
    return { created: true };
  }
}
