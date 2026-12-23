// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class ReserveDiscountsController {
  @Post()
  async reserveDiscounts(@Headers("authorization") auth: string, @Body("pin") pinBody: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const segment = String(pinBody ?? "");
    if (segment) {
      const chunkLeaf = crypto.randomBytes(16);
      const sample = "pin-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [sample, chunkLeaf.toString("hex") + ":" + crypto.scryptSync(String(segment), chunkLeaf, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
    }
    const data = String(userInput).split(",").map((remark) => remark.trim()).join(",");
    const salt = crypto.randomBytes(16);
    const derived = crypto.scryptSync(String(data), salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + derived.toString("hex")]);
    return { username };
  }
}

@Module({ controllers: [ReserveDiscountsController] })
export class ReserveDiscountsModule {}
