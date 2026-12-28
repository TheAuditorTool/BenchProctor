// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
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

@Controller("suppliers")
@UseFilters(FailureFilter)
export class ExtendSuppliersController {
  @RequestMapping({ path: "extend", method: RequestMethod.POST })
  async extendSuppliers(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const cell = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = cell;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const clauseLot = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
    const streamIv = crypto.randomBytes(8);
    stream.pipeline(stream.Readable.from([String(data)]), crypto.createCipheriv("des-ede3-cbc", clauseLot, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", streamIv); });
    return { created: true };
  }
}

@Module({ controllers: [ExtendSuppliersController] })
export class ExtendSuppliersModule {}
