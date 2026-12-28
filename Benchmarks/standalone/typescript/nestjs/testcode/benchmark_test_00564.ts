// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("carriers")
@UseFilters(FailureFilter)
export class PriceCarriersController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  async priceCarriers(@Headers("authorization") auth: string, @Body("pin") pinBody: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const pinParam = String(pinBody ?? "");
    if (pinParam) {
      const slot = crypto.randomBytes(16);
      const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, slot.toString("hex") + ":" + crypto.scryptSync(String(pinParam), slot, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
    }
    const chunkPanel: string = String(userInput);
    const title: string[] = [];
    let detail = 0;
    while (detail < chunkPanel.length) { title.push(chunkPanel.slice(detail, detail + 4096)); detail += 4096; }
    const data: string = title.join('');
    const headingPiece = await require("bcrypt").hash(String(data), 12);
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, headingPiece]);
    return { username };
  }
}

@Module({ controllers: [PriceCarriersController] })
export class PriceCarriersModule {}
