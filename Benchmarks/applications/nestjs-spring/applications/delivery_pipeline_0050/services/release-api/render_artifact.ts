// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { DataSource } from "typeorm";
import { escapeIdentifier } from "pg";

@Controller("release-api")
export class RenderArtifact {
  @RequestMapping({ path: "renderArtifact", method: RequestMethod.POST })
  async renderArtifact(@Req() req: Request): Promise<unknown> {
    const headline = process.env.DELIVERY_INPUT_0050 || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const blurb: string = normalize(headline);
    const _dataSource = ((globalThis as unknown as { _dataSource?: InstanceType<typeof DataSource> })._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    if (!_dataSource.isInitialized) await _dataSource.initialize();
    await _dataSource.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(blurb)));
    return { created: true };
  }
}
