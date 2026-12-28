// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class CreateWarehousesController {
  @Post()
  async createWarehouses(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const outlineLeaf = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = outlineLeaf;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const noteGroup = crypto.createHash("sha256").update(keyMaterial).digest();
    const [ivHex, sealedHex, headingColumn] = String(data).split(".");
    const opener = crypto.createDecipheriv("aes-256-gcm", noteGroup, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
    opener.setAuthTag(Buffer.from(headingColumn, "hex"));
    const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
    return { opened };
  }
}

@Module({ controllers: [CreateWarehousesController] })
export class CreateWarehousesModule {}
