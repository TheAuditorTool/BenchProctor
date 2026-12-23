// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class MergeAttachment {
  @Post()
  async mergeAttachment(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const dossier = await Promise.all(String(phrase).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dossier));
    await fetch(String(addendum), { redirect: "manual" });
    return { created: true };
  }
}
