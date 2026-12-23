// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import { IsString } from "class-validator";
import * as stream from "node:stream";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

class UserInputDto {
  @IsString()
  payload!: string;
}
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("payments")
@UseFilters(FailureFilter)
export class ReviewPaymentsController {
  @RequestMapping({ path: "review", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async reviewPayments(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (storeCause) { data = userInput; }
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const field = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
    const noteRow = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
    const panel = crypto.randomBytes(16);
    const column = crypto.createCipheriv("aes-256-cbc", field, panel);
    stream.Readable.from([String(data)]).pipe(column).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([panel, crypto.createHmac("sha256", noteRow).update(Buffer.concat([panel, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
    return { created: true };
  }
}

@Module({ controllers: [ReviewPaymentsController] })
export class ReviewPaymentsModule {}
