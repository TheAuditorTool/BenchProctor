// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller({ path: "warehouse-sync", scope: Scope.DEFAULT })
export class FormatStock {
  @Post("formatStock")
  async formatStock(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const blurb = _requestDoc.value;
    const restock: string = String(blurb).split("\n").reduce(function onInput(text: string, line: string, index: number): string { return index === 0 ? line : text + "\n" + line; }, "");
    const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
    http.get(backorder);
    return { created: true };
  }
}
