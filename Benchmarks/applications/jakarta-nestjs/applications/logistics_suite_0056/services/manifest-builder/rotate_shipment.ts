// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("manifest-builder")
export class RotateShipment {
  @Post("rotateShipment")
  async rotateShipment(@Req() req: Request): Promise<unknown> {
    const snippet = process.env.SHIPPING_INPUT_0056 || "";
    const parcel = String(snippet).split(/[ \t]+/).join(" ");
    const reportSpec = jsYaml.load(String(parcel), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
