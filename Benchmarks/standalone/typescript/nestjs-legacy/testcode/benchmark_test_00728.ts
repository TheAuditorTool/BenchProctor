// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, UsePipes, ValidationPipe } from "@nestjs/common";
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

@Controller("courses")
@UseFilters(FailureFilter)
export class TransferCoursesController {
  @Post("transfer")
  @UsePipes(new ValidationPipe())
  async transferCourses(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const streamKey = crypto.createHash("sha256").update(keyMaterial).digest();
    const streamIv = crypto.randomBytes(12);
    const captionUnit = crypto.createCipheriv("chacha20-poly1305", streamKey, streamIv, { authTagLength: 16 });
    stream.pipeline(stream.Readable.from([String(userInput)]), captionUnit, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, captionUnit.getAuthTag()])); });
    return { created: true };
  }
}
