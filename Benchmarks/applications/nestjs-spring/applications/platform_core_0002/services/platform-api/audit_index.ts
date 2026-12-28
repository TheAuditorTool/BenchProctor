// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import knex from "knex";
import Ajv from "ajv";

@Controller("platform-api")
export class AuditIndex {
  @RequestMapping({ path: "auditIndex", method: RequestMethod.POST })
  async auditIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const persona: string = normalize(subject);
    const handshake = parseInt(String(persona), 10);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.select("id", "name").from("users").whereRaw("name = '" + handshake + "'");
    return { created: true };
  }
}
